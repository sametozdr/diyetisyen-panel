import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { authService } from '../../../../lib/auth';
import { fixDatabaseUrl } from '../../../../lib/db-utils';
import { handleApiError, validateRequired, AuthenticationError, createApiResponse } from '../../../../lib/error-handler';
import { adminLoginSchema, InputSanitizer, RateLimiter } from '../../../../lib/validation';

export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    console.log('Admin login API çağrıldı');
    
    // Rate limiting kontrolü
    const clientIp = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown';
    
    const rateLimit = RateLimiter.checkLimit(`admin_login:${clientIp}`, 5, 15 * 60 * 1000);
    if (!rateLimit.allowed) {
      return createApiResponse({
        success: false,
        error: `Çok fazla başarısız giriş denemesi. ${Math.ceil((rateLimit.resetTime.getTime() - Date.now()) / 60000)} dakika sonra tekrar deneyin.`
      }, 429);
    }
    
    // Create Prisma client with fixed URL
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl
        }
      }
    });
    
    const body = await request.json();
    
    // Input validation ve sanitization
    const validationResult = adminLoginSchema.safeParse(body);
    if (!validationResult.success) {
      return createApiResponse({
        success: false,
        error: 'Geçersiz giriş bilgileri',
        details: validationResult.error.issues.map(issue => issue.message)
      }, 400);
    }
    
    const { email, password } = validationResult.data;
    const sanitizedEmail = InputSanitizer.normalizeEmail(email);
    
    console.log('Sanitized Email:', sanitizedEmail);

    console.log('Kullanıcı aranıyor...');
    
    // Kullanıcıyı bul
    const user = await prisma.user.findUnique({ 
      where: { email: sanitizedEmail } 
    });

    console.log('Kullanıcı bulundu:', !!user);
    
    if (!user) {
      console.log('Kullanıcı bulunamadı');
      throw new AuthenticationError('Geçersiz email veya şifre');
    }

    // Yeni schema'dan profile ve security bilgilerini al
    const profile = user.profile as any;
    const security = user.security as any;
    
    console.log('Kullanıcı profili:', profile);
    console.log('Kullanıcı güvenlik bilgileri:', security);

    // Rol kontrolü - yeni schema'da profile.role
    if (!profile?.role || (profile.role !== 'ADMIN' && profile.role !== 'DIETITIAN')) {
      console.log('Kullanıcı yönetici/diyetisyen değil, rol:', profile?.role);
      throw new AuthenticationError('Geçersiz email veya şifre');
    }

    // Hesap aktif mi kontrol et - yeni schema'da security.isActive
    if (!security?.isActive) {
      console.log('Hesap aktif değil');
      throw new AuthenticationError('Hesap aktif değil');
    }

    console.log('Şifre kontrol ediliyor...');
    
    // Şifre kontrolü
    const isPasswordValid = await authService.verifyPassword(password, user.passwordHash);
    
    console.log('Şifre geçerli:', isPasswordValid);
    
    if (!isPasswordValid) {
      console.log('Yanlış şifre');
      throw new AuthenticationError('Geçersiz email veya şifre');
    }

    // Başarılı giriş - rate limit sıfırla
    RateLimiter.resetLimit(`admin_login:${clientIp}`);

    console.log('JWT token\'ları oluşturuluyor...');

    // JWT token'ları oluştur
    const accessToken = authService.generateAccessToken({
      userId: user.id,
      email: user.email,
      role: profile.role
    });

    const refreshToken = authService.generateRefreshToken({
      userId: user.id
    });

    console.log('Giriş başarılı!');

    // Response
    return createApiResponse({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: profile.role,
        emailVerified: security.emailVerified
      },
      accessToken,
      refreshToken
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
} 