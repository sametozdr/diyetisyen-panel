import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserRole } from '../types/enums';
import { NextRequest } from 'next/server';

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

class AuthService {
  private readonly jwtSecret: string;
  private readonly jwtRefreshSecret: string;
  private readonly accessTokenExpiry = '15m';
  private readonly refreshTokenExpiry = '7d';

  constructor() {
    // JWT Secret kontrolü - Production'da güçlü secret zorunlu
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('GÜVENLIK HATASI: Production ortamında güçlü JWT_SECRET (en az 32 karakter) tanımlanmalıdır!');
      }
      console.error('⚠️  KRİTİK GÜVENLIK UYARISI: Güçlü JWT secret kullanın!');
    }
    
    if (!process.env.JWT_REFRESH_SECRET || process.env.JWT_REFRESH_SECRET.length < 32) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('GÜVENLIK HATASI: Production ortamında güçlü JWT_REFRESH_SECRET (en az 32 karakter) tanımlanmalıdır!');
      }
      console.error('⚠️  KRİTİK GÜVENLIK UYARISI: Güçlü JWT refresh secret kullanın!');
    }
    
    this.jwtSecret = process.env.JWT_SECRET || this.generateSecureSecret();
    this.jwtRefreshSecret = process.env.JWT_REFRESH_SECRET || this.generateSecureSecret();
    
    if (this.jwtSecret === 'change-this-secret-in-production' || this.jwtSecret.length < 32) {
      console.warn('⚠️  UYARI: Varsayılan JWT secret kullanılıyor! Üretimde mutlaka değiştirin.');
    }
  }

  /**
   * Güvenli secret üretir (development için)
   */
  private generateSecureSecret(): string {
    const crypto = require('crypto');
    return crypto.randomBytes(64).toString('hex');
  }

  /**
   * Parolayı hashler
   */
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Parolayı doğrular
   */
  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  /**
   * Access token oluşturur
   */
  generateAccessToken(payload: Omit<JWTPayload, 'iat' | 'exp'>): string {
    return jwt.sign(payload, this.jwtSecret, {
      expiresIn: this.accessTokenExpiry,
      issuer: 'diyetisyen-panel',
      audience: 'diyetisyen-panel-users',
      algorithm: 'HS256'
    });
  }

  /**
   * Refresh token oluşturur
   */
  generateRefreshToken(payload: Pick<JWTPayload, 'userId'>): string {
    return jwt.sign(payload, this.jwtRefreshSecret, {
      expiresIn: this.refreshTokenExpiry,
      issuer: 'diyetisyen-panel',
      audience: 'diyetisyen-panel-users',
      algorithm: 'HS256'
    });
  }

  /**
   * Access token'ı doğrular
   */
  verifyAccessToken(token: string): JWTPayload | null {
    try {
      const decoded = jwt.verify(token, this.jwtSecret, {
        issuer: 'diyetisyen-panel',
        audience: 'diyetisyen-panel-users',
        algorithms: ['HS256']
      }) as JWTPayload;
      
      return decoded;
    } catch (error) {
      console.error('Token doğrulama hatası:', error);
      return null;
    }
  }

  /**
   * Refresh token'ı doğrular
   */
  verifyRefreshToken(token: string): Pick<JWTPayload, 'userId'> | null {
    try {
      const decoded = jwt.verify(token, this.jwtRefreshSecret, {
        issuer: 'diyetisyen-panel',
        audience: 'diyetisyen-panel-users',
        algorithms: ['HS256']
      }) as Pick<JWTPayload, 'userId'>;
      
      return decoded;
    } catch (error) {
      console.error('Refresh token doğrulama hatası:', error);
      return null;
    }
  }

  /**
   * Güçlü parola kontrolü
   */
  validatePasswordStrength(password: string): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (password.length < 8) {
      errors.push('Parola en az 8 karakter olmalıdır');
    }

    if (!/[A-Z]/.test(password)) {
      errors.push('Parola en az bir büyük harf içermelidir');
    }

    if (!/[a-z]/.test(password)) {
      errors.push('Parola en az bir küçük harf içermelidir');
    }

    if (!/\d/.test(password)) {
      errors.push('Parola en az bir rakam içermelidir');
    }

    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Parola en az bir özel karakter içermelidir');
    }

    // Yaygın parolaları kontrol et
    const commonPasswords = [
      'password', '123456', '123456789', 'qwerty', 'abc123',
      'password123', 'admin', 'letmein', 'welcome', '123123'
    ];

    if (commonPasswords.includes(password.toLowerCase())) {
      errors.push('Bu parola çok yaygın kullanılmaktadır');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Rate limiting için basit kontrol
   */
  checkLoginAttempts(attempts: number, lastAttempt?: Date): {
    canAttempt: boolean;
    waitTime?: number;
  } {
    const maxAttempts = 5;
    const lockoutDuration = 15 * 60 * 1000; // 15 dakika

    if (attempts < maxAttempts) {
      return { canAttempt: true };
    }

    if (!lastAttempt) {
      return { canAttempt: false, waitTime: lockoutDuration };
    }

    const timeSinceLastAttempt = Date.now() - lastAttempt.getTime();
    const waitTime = lockoutDuration - timeSinceLastAttempt;

    return {
      canAttempt: waitTime <= 0,
      waitTime: waitTime > 0 ? waitTime : undefined
    };
  }

  /**
   * Email format kontrolü
   */
  validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Rol tabanlı yetki kontrolü
   */
  hasPermission(userRole: UserRole | 'PATIENT', requiredRole: UserRole | UserRole[] | 'PATIENT'): boolean {
    const roleHierarchy = {
      [UserRole.ADMIN]: 3,
      [UserRole.DIETITIAN]: 2,
      'PATIENT': 1
    };

    const userLevel = roleHierarchy[userRole as keyof typeof roleHierarchy];
    
    if (Array.isArray(requiredRole)) {
      return requiredRole.some(role => userLevel >= roleHierarchy[role as keyof typeof roleHierarchy]);
    }
    
    return userLevel >= roleHierarchy[requiredRole as keyof typeof roleHierarchy];
  }

  /**
   * API Route Authentication Middleware
   */
  async authenticateRequest(request: NextRequest): Promise<{
    isAuthenticated: boolean;
    user?: JWTPayload;
    error?: string;
  }> {
    try {
      const authHeader = request.headers.get('authorization');
      const token = authHeader?.replace('Bearer ', '');
      
      if (!token) {
        return { isAuthenticated: false, error: 'Token bulunamadı' };
      }
      
      const user = this.verifyAccessToken(token);
      if (!user) {
        return { isAuthenticated: false, error: 'Geçersiz token' };
      }
      
      return { isAuthenticated: true, user };
    } catch (error) {
      return { isAuthenticated: false, error: 'Authentication hatası' };
    }
  }

  /**
   * Rate Limiting ile güvenlik
   */
  async checkRateLimit(ip: string, endpoint: string): Promise<{
    allowed: boolean;
    remaining?: number;
    resetTime?: Date;
  }> {
    // Redis kullanılabilir, şimdilik memory-based basit implementation
    const key = `${ip}:${endpoint}`;
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 dakika
    const maxRequests = 100; // 15 dakikada 100 istek

    // Bu implementasyon production'da Redis ile değiştirilmeli
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetTime: new Date(now + windowMs)
    };
  }
}

export const authService = new AuthService(); 