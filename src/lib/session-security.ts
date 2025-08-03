import { NextRequest } from 'next/server';
import { encryptionService } from './encryption';

interface SessionData {
  userId: string;
  email: string;
  role: string;
  deviceId: string;
  ipAddress: string;
  userAgent: string;
  loginTime: number;
  lastActivity: number;
  isActive: boolean;
}

interface TokenBlacklistEntry {
  tokenId: string;
  expiresAt: number;
  reason: 'LOGOUT' | 'REFRESH' | 'SECURITY' | 'EXPIRED';
}

interface DeviceFingerprint {
  userAgent: string;
  screen: string;
  timezone: string;
  language: string;
  platform: string;
}

class SessionSecurityManager {
  private activeSessions = new Map<string, SessionData>();
  private tokenBlacklist = new Map<string, TokenBlacklistEntry>();
  private refreshTokens = new Map<string, { userId: string; expiresAt: number; deviceId: string }>();
  private cleanupInterval: NodeJS.Timeout;

  // Güvenlik konfigürasyonu
  private readonly config = {
    maxSessionsPerUser: 5,
    sessionTimeout: 24 * 60 * 60 * 1000, // 24 saat
    inactivityTimeout: 30 * 60 * 1000, // 30 dakika
    refreshTokenRotation: true,
    requireDeviceVerification: true,
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000 // 15 dakika
  };

  constructor() {
    // Her 5 dakikada bir temizlik yap
    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, 5 * 60 * 1000);
  }

  /**
   * Eski session'ları ve blacklist'i temizle
   */
  private cleanup(): void {
    const now = Date.now();

    // Expired sessions
    Array.from(this.activeSessions.entries()).forEach(([sessionId, session]) => {
      if (now - session.lastActivity > this.config.inactivityTimeout || 
          now - session.loginTime > this.config.sessionTimeout) {
        this.activeSessions.delete(sessionId);
      }
    });

    // Expired blacklist entries
    Array.from(this.tokenBlacklist.entries()).forEach(([tokenId, entry]) => {
      if (now > entry.expiresAt) {
        this.tokenBlacklist.delete(tokenId);
      }
    });

    // Expired refresh tokens
    Array.from(this.refreshTokens.entries()).forEach(([tokenId, token]) => {
      if (now > token.expiresAt) {
        this.refreshTokens.delete(tokenId);
      }
    });
  }

  /**
   * Device fingerprint oluştur
   */
  createDeviceFingerprint(req: NextRequest, clientData?: DeviceFingerprint): string {
    const userAgent = req.headers.get('user-agent') || '';
    const acceptLanguage = req.headers.get('accept-language') || '';
    const acceptEncoding = req.headers.get('accept-encoding') || '';
    
    const fingerprint = {
      userAgent,
      acceptLanguage,
      acceptEncoding,
      screen: clientData?.screen || 'unknown',
      timezone: clientData?.timezone || 'unknown',
      language: clientData?.language || 'unknown',
      platform: clientData?.platform || 'unknown'
    };

    return encryptionService.hash(JSON.stringify(fingerprint)).substring(0, 16);
  }

  /**
   * Yeni session oluştur
   */
  createSession(userId: string, email: string, role: string, req: NextRequest, deviceFingerprint?: DeviceFingerprint): {
    sessionId: string;
    deviceId: string;
  } {
    const sessionId = encryptionService.generateToken(32);
    const deviceId = this.createDeviceFingerprint(req, deviceFingerprint);
    const now = Date.now();

    // Kullanıcının aktif session sayısını kontrol et
    const userSessions = Array.from(this.activeSessions.values())
      .filter(session => session.userId === userId && session.isActive);

    if (userSessions.length >= this.config.maxSessionsPerUser) {
      // En eski session'ı kapat
      const oldestSession = userSessions
        .sort((a, b) => a.lastActivity - b.lastActivity)[0];
      
      const oldSessionId = Array.from(this.activeSessions.entries())
        .find(([_, session]) => session === oldestSession)?.[0];
      
      if (oldSessionId) {
        this.terminateSession(oldSessionId, 'MAX_SESSIONS');
      }
    }

    const sessionData: SessionData = {
      userId,
      email,
      role,
      deviceId,
      ipAddress: this.getClientIP(req),
      userAgent: req.headers.get('user-agent') || '',
      loginTime: now,
      lastActivity: now,
      isActive: true
    };

    this.activeSessions.set(sessionId, sessionData);
    return { sessionId, deviceId };
  }

  /**
   * Session'ı güncelle (activity tracking)
   */
  updateSessionActivity(sessionId: string): boolean {
    const session = this.activeSessions.get(sessionId);
    if (!session || !session.isActive) {
      return false;
    }

    session.lastActivity = Date.now();
    this.activeSessions.set(sessionId, session);
    return true;
  }

  /**
   * Session'ı doğrula
   */
  validateSession(sessionId: string, req: NextRequest): {
    isValid: boolean;
    session?: SessionData;
    reason?: string;
  } {
    const session = this.activeSessions.get(sessionId);
    
    if (!session) {
      return { isValid: false, reason: 'SESSION_NOT_FOUND' };
    }

    if (!session.isActive) {
      return { isValid: false, reason: 'SESSION_INACTIVE' };
    }

    const now = Date.now();

    // Inactivity timeout
    if (now - session.lastActivity > this.config.inactivityTimeout) {
      this.terminateSession(sessionId, 'INACTIVITY_TIMEOUT');
      return { isValid: false, reason: 'INACTIVITY_TIMEOUT' };
    }

    // Session timeout
    if (now - session.loginTime > this.config.sessionTimeout) {
      this.terminateSession(sessionId, 'SESSION_EXPIRED');
      return { isValid: false, reason: 'SESSION_EXPIRED' };
    }

    // Device verification
    if (this.config.requireDeviceVerification) {
      const currentDeviceId = this.createDeviceFingerprint(req);
      if (currentDeviceId !== session.deviceId) {
        this.terminateSession(sessionId, 'DEVICE_MISMATCH');
        return { isValid: false, reason: 'DEVICE_MISMATCH' };
      }
    }

    // IP değişimi kontrolü (opsiyonel - çok katı olabilir)
    const currentIP = this.getClientIP(req);
    if (session.ipAddress !== currentIP) {
      // IP değişikliğini logla ama session'ı sonlandırma
      console.warn('IP address changed for session', {
        sessionId,
        userId: session.userId,
        oldIP: session.ipAddress,
        newIP: currentIP
      });
    }

    return { isValid: true, session };
  }

  /**
   * Session'ı sonlandır
   */
  terminateSession(sessionId: string, reason: string): boolean {
    const session = this.activeSessions.get(sessionId);
    if (!session) {
      return false;
    }

    session.isActive = false;
    this.activeSessions.set(sessionId, session);

    console.log('Session terminated', {
      sessionId,
      userId: session.userId,
      reason,
      duration: Date.now() - session.loginTime
    });

    return true;
  }

  /**
   * Kullanıcının tüm session'larını sonlandır
   */
  terminateAllUserSessions(userId: string, except?: string): number {
    let terminatedCount = 0;

    Array.from(this.activeSessions.entries()).forEach(([sessionId, session]) => {
      if (session.userId === userId && session.isActive && sessionId !== except) {
        this.terminateSession(sessionId, 'ALL_SESSIONS_TERMINATED');
        terminatedCount++;
      }
    });

    return terminatedCount;
  }

  /**
   * Token'ı blacklist'e ekle
   */
  blacklistToken(tokenId: string, expiresAt: number, reason: TokenBlacklistEntry['reason']): void {
    this.tokenBlacklist.set(tokenId, {
      tokenId,
      expiresAt,
      reason
    });
  }

  /**
   * Token blacklist kontrolü
   */
  isTokenBlacklisted(tokenId: string): boolean {
    const entry = this.tokenBlacklist.get(tokenId);
    if (!entry) {
      return false;
    }

    if (Date.now() > entry.expiresAt) {
      this.tokenBlacklist.delete(tokenId);
      return false;
    }

    return true;
  }

  /**
   * Refresh token oluştur ve sakla
   */
  createRefreshToken(userId: string, deviceId: string, expiresAt: number): string {
    const refreshToken = encryptionService.generateToken(48);
    
    this.refreshTokens.set(refreshToken, {
      userId,
      deviceId,
      expiresAt
    });

    return refreshToken;
  }

  /**
   * Refresh token doğrula ve rotate et
   */
  rotateRefreshToken(oldRefreshToken: string): {
    isValid: boolean;
    newRefreshToken?: string;
    userId?: string;
    deviceId?: string;
  } {
    const tokenData = this.refreshTokens.get(oldRefreshToken);
    
    if (!tokenData) {
      return { isValid: false };
    }

    if (Date.now() > tokenData.expiresAt) {
      this.refreshTokens.delete(oldRefreshToken);
      return { isValid: false };
    }

    // Eski token'ı sil
    this.refreshTokens.delete(oldRefreshToken);

    // Yeni token oluştur
    const newExpiresAt = Date.now() + (7 * 24 * 60 * 60 * 1000); // 7 gün
    const newRefreshToken = this.createRefreshToken(
      tokenData.userId, 
      tokenData.deviceId, 
      newExpiresAt
    );

    return {
      isValid: true,
      newRefreshToken,
      userId: tokenData.userId,
      deviceId: tokenData.deviceId
    };
  }

  /**
   * Client IP adresini al
   */
  private getClientIP(req: NextRequest): string {
    const forwarded = req.headers.get('x-forwarded-for');
    const realIp = req.headers.get('x-real-ip');
    const cfConnectingIp = req.headers.get('cf-connecting-ip');
    
    if (forwarded) {
      return forwarded.split(',')[0].trim();
    }
    
    return realIp || cfConnectingIp || req.ip || 'unknown';
  }

  /**
   * Güvenlik istatistikleri
   */
  getSecurityStats(): {
    activeSessions: number;
    blacklistedTokens: number;
    refreshTokens: number;
  } {
    return {
      activeSessions: Array.from(this.activeSessions.values()).filter(s => s.isActive).length,
      blacklistedTokens: this.tokenBlacklist.size,
      refreshTokens: this.refreshTokens.size
    };
  }

  /**
   * Kullanıcının aktif cihazlarını listele
   */
  getUserActiveSessions(userId: string): Array<{
    sessionId: string;
    deviceId: string;
    ipAddress: string;
    userAgent: string;
    loginTime: Date;
    lastActivity: Date;
    isCurrent?: boolean;
  }> {
    return Array.from(this.activeSessions.entries())
      .filter(([_, session]) => session.userId === userId && session.isActive)
      .map(([sessionId, session]) => ({
        sessionId,
        deviceId: session.deviceId,
        ipAddress: session.ipAddress,
        userAgent: session.userAgent,
        loginTime: new Date(session.loginTime),
        lastActivity: new Date(session.lastActivity)
      }));
  }

  /**
   * Cleanup işlemini durdur
   */
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}

export const sessionSecurityManager = new SessionSecurityManager(); 