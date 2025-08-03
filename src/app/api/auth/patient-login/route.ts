import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';
import { authService } from '@/lib/auth';
import { patientLoginSchema, InputSanitizer, RateLimiter } from '@/lib/validation';

// Patient Login - KALICI ÇÖZÜM (Bağımsız Patient Modeli)
export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    // Rate limiting kontrolü
    const clientIp = request.headers.get('x-forwarded-for') || 
                     request.headers.get('x-real-ip') || 
                     'unknown';
    
    const rateLimit = RateLimiter.checkLimit(`patient_login:${clientIp}`, 5, 15 * 60 * 1000);
    if (!rateLimit.allowed) {
      return createApiResponse({
        success: false,
        error: `Çok fazla başarısız giriş denemesi. ${Math.ceil((rateLimit.resetTime.getTime() - Date.now()) / 60000)} dakika sonra tekrar deneyin.`
      }, 429);
    }

    const body = await request.json();
    
    // Input validation ve sanitization
    const validationResult = patientLoginSchema.safeParse(body);
    if (!validationResult.success) {
      return createApiResponse({
        success: false,
        error: 'Geçersiz giriş bilgileri',
        details: validationResult.error.issues.map(issue => issue.message)
      }, 400);
    }
    
    const { email, password } = validationResult.data;
    const sanitizedEmail = InputSanitizer.normalizeEmail(email);

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Find patient directly (bağımsız Patient modeli)
    const patient = await (prisma as any).patient.findUnique({
      where: { email: sanitizedEmail }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Geçersiz e-posta veya şifre'
      }, 401);
    }

    // JSON fields'leri parse et
    const personal = patient.personal || {};
    const security = patient.security || {};
    const consent = patient.consent || null;

    console.log('🔍 Patient data structure:', {
      id: patient.id,
      email: patient.email,
      personal: personal,
      security: security,
      consent: consent
    });

    // Check if account is active
    if (!security.isActive) {
      return createApiResponse({
        success: false,
        error: 'Hesabınız askıya alınmış. Lütfen yöneticinizle iletişime geçin.'
      }, 403);
    }

    // Check login attempts
    const loginAttempts = security.loginAttempts || 0;
    const lastLoginAt = security.lastLogin ? new Date(security.lastLogin) : undefined;
    const loginCheck = authService.checkLoginAttempts(loginAttempts, lastLoginAt);
    if (!loginCheck.canAttempt) {
      return createApiResponse({
        success: false,
        error: `Çok fazla başarısız giriş denemesi. ${Math.ceil((loginCheck.waitTime || 0) / 60000)} dakika sonra tekrar deneyin.`
      }, 429);
    }

    // Verify password
    const isValidPassword = await authService.verifyPassword(password, patient.passwordHash);
    
    if (!isValidPassword) {
      // Increment login attempts
      await (prisma as any).patient.update({
        where: { id: patient.id },
        data: {
          security: {
            ...security,
            loginAttempts: loginAttempts + 1,
            lastLogin: new Date().toISOString()
          }
        }
      });

      return createApiResponse({
        success: false,
        error: 'Geçersiz e-posta veya şifre'
      }, 401);
    }

    // Reset login attempts and update last login
    await (prisma as any).patient.update({
      where: { id: patient.id },
      data: {
        security: {
          ...security,
          loginAttempts: 0,
          lastLogin: new Date().toISOString(),
          lastLoginIp: clientIp
        }
      }
    });

    // Başarılı giriş - rate limit sıfırla
    RateLimiter.resetLimit(`patient_login:${clientIp}`);

    // Check if first login (password change needed)
    const isFirstLogin = !security.emailVerified;
    console.log('🔍 Patient login check - isFirstLogin:', isFirstLogin, 'emailVerified:', security.emailVerified);

    // Check KVKK consent status
    const needsKvkkConsent = !consent || consent.status !== 'APPROVED';
    console.log('🔍 Patient login check - needsKvkkConsent:', needsKvkkConsent, 'consent:', consent);

    // Generate special tokens for patient authentication
    const accessToken = authService.generateAccessToken({
      userId: patient.id,
      email: patient.email,
      role: 'PATIENT' as any // Patient role for JWT
    });

    const refreshToken = authService.generateRefreshToken({
      userId: patient.id
    });

    // Prepare patient data for response (JSON fields'lerden al)
    const patientData = {
      id: patient.id,
      email: patient.email,
      firstName: personal.firstName || '',
      lastName: personal.lastName || '',
      phone: personal.phone || '',
      dateOfBirth: personal.dateOfBirth || null,
      gender: personal.gender || '',
      height: patient.healthProfile?.height || null,
      currentWeight: patient.currentStatus?.weight || null,
      targetWeight: patient.healthProfile?.targetWeight || null,
      status: security.isActive ? 'ACTIVE' : 'INACTIVE',
      isFirstLogin,
      needsKvkkConsent,
      kvkkConsentStatus: consent?.status || 'PENDING'
    };

    const redirectTo = isFirstLogin || needsKvkkConsent ? '/patient/onboarding' : '/dashboard/patient';
    console.log('🎯 Patient login redirect decision:', { 
      isFirstLogin, 
      needsKvkkConsent, 
      redirectTo,
      patientId: patient.id,
      email: patient.email 
    });

    const response = createApiResponse({
      success: true,
      message: 'Giriş başarılı',
      data: {
        patient: patientData,
        accessToken,
        refreshToken,
        redirectTo
      }
    });

    // Set HTTP-only cookies for tokens
    const headers = new Headers(response.headers);
    headers.set('Set-Cookie', [
      `patientAccessToken=${accessToken}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=900`, // 15 minutes
      `patientRefreshToken=${refreshToken}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800` // 7 days
    ].join(', '));

    return new Response(response.body, {
      status: response.status,
      headers
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
} 