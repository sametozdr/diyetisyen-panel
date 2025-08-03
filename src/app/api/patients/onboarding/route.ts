import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';
import { authService } from '@/lib/auth';

// Patient Onboarding - İlk Giriş + KVKK
export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    const body = await request.json();
    const { 
      patientId, 
      currentPassword, 
      newPassword, 
      kvkkConsents
    } = body;

    if (!patientId || !currentPassword || !newPassword) {
      return createApiResponse({
        success: false,
        error: 'Gerekli alanlar eksik'
      }, 400);
    }

    if (newPassword.length < 8) {
      return createApiResponse({
        success: false,
        error: 'Yeni şifre en az 8 karakter olmalıdır'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Find patient
    const patient = await (prisma as any).patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Danışan bulunamadı'
      }, 404);
    }

    // Verify current password
    const isValidPassword = await authService.verifyPassword(currentPassword, patient.passwordHash);
    
    if (!isValidPassword) {
      return createApiResponse({
        success: false,
        error: 'Mevcut şifre hatalı'
      }, 401);
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 12);

    // JSON fields'leri parse et
    const security = patient.security || {};
    const consent = patient.consent || {};

    // Update patient password and verification status
    const updatedPatient = await (prisma as any).patient.update({
      where: { id: patientId },
      data: {
        passwordHash: hashedNewPassword,
        security: {
          ...security,
          emailVerified: true,
          emailVerifiedAt: new Date().toISOString()
        },
        consent: kvkkConsents ? {
          status: 'APPROVED',
          permissions: {
            dataProcessing: kvkkConsents.personalDataProcessing || false,
            marketing: kvkkConsents.communicationConsent || false,
            analytics: kvkkConsents.marketingConsent || false,
            thirdParty: kvkkConsents.thirdPartySharing || false
          },
          consentDate: new Date().toISOString(),
          ipAddress: request.headers.get('x-forwarded-for') || 
                    request.headers.get('x-real-ip') || 
                    'unknown',
          userAgent: request.headers.get('user-agent') || 'unknown',
          version: '1.0'
        } : consent
      }
    });

    return createApiResponse({
      success: true,
      message: 'Onboarding başarıyla tamamlandı',
      data: {
        patientId: updatedPatient.id,
        emailVerified: updatedPatient.security?.emailVerified || false,
        kvkkStatus: updatedPatient.consent?.status || 'NONE'
      }
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
}

// GET KVKK status for patient
export async function GET(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    const url = new URL(request.url);
    const patientId = url.searchParams.get('patientId');

    if (!patientId) {
      return createApiResponse({
        success: false,
        error: 'Patient ID gereklidir'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Get patient with correct JSON structure
    const patient = await (prisma as any).patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Danışan bulunamadı'
      }, 404);
    }

    const security = patient.security || {};
    const consent = patient.consent || {};

    return createApiResponse({
      success: true,
      data: {
        patientId: patient.id,
        emailVerified: security.emailVerified || false,
        kvkkConsent: consent,
        needsPasswordChange: !security.emailVerified,
        needsKvkkConsent: !consent.status || consent.status !== 'APPROVED'
      }
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
} 