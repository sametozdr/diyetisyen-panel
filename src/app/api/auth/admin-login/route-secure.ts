import { NextRequest, NextResponse } from 'next/server';
import { withSecurity } from '@/lib/security-middleware';
import { authService } from '@/lib/auth';
import { securityMonitor } from '@/lib/security-monitoring';
import { sessionSecurityManager } from '@/lib/session-security';
import { rateLimiter, createLoginRateLimit } from '@/lib/rate-limiter';
import { prisma } from '@/lib/prisma';
import { adminLoginSchema } from '@/lib/validation';

/**
 * YENİ GÜVENLİK SİSTEMİ İLE ENTEGRE EDİLMİŞ ADMIN LOGIN
 * Bu dosya mevcut API'lerin nasıl güvenlik sistemi ile entegre edileceğinin örneğidir
 */
export async function POST(req: NextRequest) {
  return withSecurity(async (req: NextRequest) => {
    let sessionId: string | undefined;
    
    try {
      // 1. LOGIN-SPECIFIC RATE LIMITING
      const rateLimitOptions = createLoginRateLimit();
      const rateLimitResult = rateLimiter.check(req, rateLimitOptions);
      
      if (!rateLimitResult.allowed) {
        securityMonitor.logFailedLogin('unknown', req, 'Rate limit exceeded');
        return rateLimiter.createRateLimitResponse(rateLimitResult, rateLimitOptions.message);
      }

      // 2. INPUT VALIDATION & SANITIZATION
      const body = await req.json();
      const validationResult = adminLoginSchema.safeParse(body);
      
      if (!validationResult.success) {
        securityMonitor.logFailedLogin(body.email || 'unknown', req, 'Invalid input format');
        return NextResponse.json({
          error: 'VALIDATION_ERROR',
          message: 'Geçersiz giriş bilgileri',
          details: validationResult.error.issues.map(issue => issue.message)
        }, { status: 400 });
      }

      const { email, password } = validationResult.data;

      // 3. USER LOOKUP & SECURITY CHECKS
      const user = await prisma.user.findUnique({ 
        where: { email } 
      });

      if (!user) {
        securityMonitor.logFailedLogin(email, req, 'User not found');
        // Security: Aynı error message kullan (information disclosure önleme)
        return NextResponse.json({
          error: 'AUTHENTICATION_FAILED',
          message: 'Geçersiz email veya şifre'
        }, { status: 401 });
      }

      // JSON schema'dan veri çıkar (mevcut system pattern'i)
      const profile = user.profile as any;
      const security = user.security as any;

      // 4. ROLE & ACCOUNT STATUS VALIDATION
      if (!profile?.role || (profile.role !== 'ADMIN' && profile.role !== 'DIETITIAN')) {
        securityMonitor.logSuspiciousActivity('Non-admin login attempt', req, {
          email,
          attemptedRole: profile?.role,
          userId: user.id
        });
        return NextResponse.json({
          error: 'AUTHENTICATION_FAILED',
          message: 'Geçersiz email veya şifre'
        }, { status: 401 });
      }

      if (!security?.isActive) {
        securityMonitor.logFailedLogin(email, req, 'Account inactive');
        return NextResponse.json({
          error: 'ACCOUNT_INACTIVE',
          message: 'Hesap aktif değil. Lütfen yönetici ile iletişime geçin.'
        }, { status: 403 });
      }

      // 5. PASSWORD VERIFICATION
      const isPasswordValid = await authService.verifyPassword(password, user.passwordHash);
      
      if (!isPasswordValid) {
        securityMonitor.logFailedLogin(email, req, 'Invalid password');
        
        // Failed attempt count'u artır (burada basit memory-based, production'da Redis)
        const attempts = (security.loginAttempts || 0) + 1;
        await prisma.user.update({
          where: { id: user.id },
          data: {
            security: {
              ...security,
              loginAttempts: attempts,
              lastFailedAttempt: new Date()
            }
          }
        });

        return NextResponse.json({
          error: 'AUTHENTICATION_FAILED',
          message: 'Geçersiz email veya şifre'
        }, { status: 401 });
      }

      // 6. SESSION CREATION (YENİ GÜVENLİK SİSTEMİ)
      const { sessionId: newSessionId, deviceId } = sessionSecurityManager.createSession(
        user.id,
        user.email,
        profile.role,
        req
      );
      sessionId = newSessionId;

      // 7. JWT TOKEN GENERATION
      const accessToken = authService.generateAccessToken({
        userId: user.id,
        email: user.email,
        role: profile.role
      });

      // 8. REFRESH TOKEN WITH ROTATION
      const refreshTokenExpiry = Date.now() + (7 * 24 * 60 * 60 * 1000); // 7 gün
      const refreshToken = sessionSecurityManager.createRefreshToken(
        user.id,
        deviceId,
        refreshTokenExpiry
      );

      // 9. SUCCESS LOGGING & AUDIT
      securityMonitor.logSuccessfulLogin(user.id, user.email, req);
      
      // KVKV Audit: Kullanıcı kendi profiline erişim
      securityMonitor.logDataAccess(
        'READ',
        'PERSONAL_DATA',
        ['id', 'email', 'role'],
        'Kullanıcı girişi - profil bilgilerine erişim',
        req,
        user.id,
        user.id,
        'CONTRACT' // Hizmet sözleşmesi gereği
      );

      // 10. SECURITY STATUS UPDATE
      await prisma.user.update({
        where: { id: user.id },
        data: {
          security: {
            ...security,
            loginAttempts: 0, // Reset attempts
            lastLogin: new Date(),
            lastIp: securityMonitor['getClientIP'](req),
            sessionId: newSessionId
          }
        }
      });

      // 11. SECURE RESPONSE
      const response = NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: profile.role,
          emailVerified: security.emailVerified,
          sessionId: newSessionId
        },
        accessToken,
        refreshToken,
        security: {
          deviceId,
          sessionTimeout: 24 * 60 * 60 * 1000, // 24 saat
          refreshTokenExpiry
        }
      });

      // 12. SECURE COOKIES (opsiyonel)
      if (process.env.NODE_ENV === 'production') {
        response.cookies.set('refreshToken', refreshToken, {
          httpOnly: true,
          secure: true,
          sameSite: 'strict',
          maxAge: 7 * 24 * 60 * 60 // 7 gün
        });
      }

      return response;

    } catch (error) {
      // 13. COMPREHENSIVE ERROR HANDLING
      securityMonitor.logSystemError(error as Error, req);
      
      // Session cleanup on error
      if (sessionId) {
        sessionSecurityManager.terminateSession(sessionId, 'LOGIN_ERROR');
      }

      return NextResponse.json({
        error: 'INTERNAL_ERROR',
        message: 'Bir hata oluştu. Lütfen daha sonra tekrar deneyin.'
      }, { status: 500 });
    }
  })(req);
}

/**
 * LOGOUT ENDPOINT - Session Security ile
 */
export async function DELETE(req: NextRequest) {
  return withSecurity(async (req: NextRequest) => {
    try {
      // Authentication kontrolü
      const auth = await authService.authenticateRequest(req);
      if (!auth.isAuthenticated || !auth.user) {
        return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
      }

      // Session bilgisini al
      const sessionId = req.headers.get('x-session-id');
      const refreshToken = req.headers.get('x-refresh-token');

      // Session'ı sonlandır
      if (sessionId) {
        sessionSecurityManager.terminateSession(sessionId, 'USER_LOGOUT');
      }

      // Refresh token'ı blacklist'e ekle
      if (refreshToken) {
        const decoded = authService.verifyRefreshToken(refreshToken);
        if (decoded) {
          sessionSecurityManager.blacklistToken(
            refreshToken,
            Date.now() + (7 * 24 * 60 * 60 * 1000),
            'LOGOUT'
          );
        }
      }

      // Logout audit
      securityMonitor.logLogout(auth.user.userId, auth.user.email, req);

      return NextResponse.json({ success: true, message: 'Çıkış yapıldı' });

    } catch (error) {
      securityMonitor.logSystemError(error as Error, req);
      return NextResponse.json({ error: 'LOGOUT_ERROR' }, { status: 500 });
    }
  })(req);
}

/**
 * REFRESH TOKEN ENDPOINT - Token Rotation ile
 */
export async function PUT(req: NextRequest) {
  return withSecurity(async (req: NextRequest) => {
    try {
      const body = await req.json();
      const { refreshToken } = body;

      if (!refreshToken) {
        return NextResponse.json({ error: 'REFRESH_TOKEN_REQUIRED' }, { status: 400 });
      }

      // Token rotation
      const rotationResult = sessionSecurityManager.rotateRefreshToken(refreshToken);
      
      if (!rotationResult.isValid) {
        securityMonitor.logSuspiciousActivity('Invalid refresh token used', req, {
          refreshToken: refreshToken.substring(0, 10) + '...'
        });
        return NextResponse.json({ error: 'INVALID_REFRESH_TOKEN' }, { status: 401 });
      }

      // Kullanıcı bilgilerini al
      const user = await prisma.user.findUnique({
        where: { id: rotationResult.userId }
      });

      if (!user) {
        return NextResponse.json({ error: 'USER_NOT_FOUND' }, { status: 404 });
      }

      const profile = user.profile as any;

      // Yeni access token oluştur
      const newAccessToken = authService.generateAccessToken({
        userId: user.id,
        email: user.email,
        role: profile.role
      });

      // Security audit
      securityMonitor.logSecurityEvent({
        type: 'LOGIN',
        severity: 'LOW',
        userId: user.id,
        userEmail: user.email,
        ipAddress: securityMonitor['getClientIP'](req),
        userAgent: req.headers.get('user-agent') || '',
        endpoint: req.nextUrl.pathname,
        description: 'Token refresh successful',
        metadata: { deviceId: rotationResult.deviceId }
      });

      return NextResponse.json({
        success: true,
        accessToken: newAccessToken,
        refreshToken: rotationResult.newRefreshToken
      });

    } catch (error) {
      securityMonitor.logSystemError(error as Error, req);
      return NextResponse.json({ error: 'TOKEN_REFRESH_ERROR' }, { status: 500 });
    }
  })(req);
} 