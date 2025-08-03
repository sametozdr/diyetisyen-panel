import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';
import { authService } from '@/lib/auth';
import { patientRegistrationSchema } from '@/lib/validation';
import { rateLimiter } from '@/lib/rate-limiter';
import { UserRole } from '@/types/enums';

// Temporary password will be provided from admin panel

// CREATE new patient - YENİ SCHEMA
export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    // Rate limiting kontrolü
    const clientIP = request.ip || 'unknown';
    const rateLimit = rateLimiter.check(request, {
      windowMs: 60000, // 1 dakika
      maxRequests: 10, // 10 request/minute
      message: 'Çok fazla istek gönderdiniz'
    });
    
    if (!rateLimit.allowed) {
      return createApiResponse({
        success: false,
        error: 'Çok fazla istek gönderildi',
        retryAfter: rateLimit.resetTime
      }, 429);
    }

    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Yetkilendirme gerekli'
      }, 401);
    }
    
    // Role kontrolü
    if (!authService.hasPermission(auth.user!.role, UserRole.DIETITIAN)) {
      return createApiResponse({
        success: false,
        error: 'Yetki yetersiz'
      }, 403);
    }

    const body = await request.json();
    
    // Input validation
    const validation = patientRegistrationSchema.safeParse(body);
    if (!validation.success) {
      return createApiResponse({
        success: false,
        error: 'Geçersiz veri formatı',
        details: validation.error.errors
      }, 400);
    }

    const validatedData = validation.data;

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Check if patient already exists
    const existingPatient = await prisma.patient.findUnique({
      where: { email: validatedData.email }
    });

    if (existingPatient) {
      return createApiResponse({
        success: false,
        error: 'Bu e-posta adresi ile kayıtlı bir danışan zaten mevcut'
      }, 400);
    }

    // Hash temporary password
    const hashedPassword = await bcrypt.hash(validatedData.tempPassword, 12);
    
    // Prepare patient data according to new schema
    const patientData = {
      email: validatedData.email,
      passwordHash: hashedPassword,
      
      // Kişisel bilgiler - JSON
      personal: {
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        phone: validatedData.phone || null,
        dateOfBirth: validatedData.dateOfBirth ? validatedData.dateOfBirth.toISOString() : null,
        gender: validatedData.gender || null
      },
      
      // Sağlık profili - JSON
      healthProfile: {
        allergies: validatedData.allergies || [],
        conditions: validatedData.medicalConditions || [],
        medications: validatedData.medications || [],
        initialWeight: validatedData.currentWeight || null,
        targetWeight: validatedData.targetWeight || null,
        height: validatedData.height || null,
        dietaryPreferences: null
      },
      
      // Antropometrik ölçümler - JSON
      anthropometric: {
        height: validatedData.height || null,
        initialWeight: validatedData.currentWeight || null,
        targetWeight: validatedData.targetWeight || null,
        waistCircumference: null,
        hipCircumference: null,
        chestCircumference: null,
        rightArmCircumference: null,
        leftArmCircumference: null,
        rightLegCircumference: null,
        leftLegCircumference: null,
        activityLevel: null,
        notes: null
      },

      // Biyokimyasal değerler - JSON
      biochemical: {
        glucose: null,
        hba1c: null,
        totalCholesterol: null,
        ldlCholesterol: null,
        hdlCholesterol: null,
        triglycerides: null,
        tsh: null,
        vitaminD: null,
        vitaminB12: null,
        ferritin: null,
        creatinine: null,
        alt: null,
        ast: null,
        notes: null
      },

      // Tanita analizi - JSON
      tanita: {
        bodyFatPercentage: null,
        bodyFatMass: null,
        muscleMass: null,
        bodyWaterPercentage: null,
        bmr: null,
        visceralFatLevel: null,
        proteinPercentage: null,
        mineralPercentage: null,
        metabolicAge: null,
        bodyRegions: {
          leftArm: { fat: null, muscle: null },
          rightArm: { fat: null, muscle: null },
          abdomen: { fat: null, muscle: null },
          leftLeg: { fat: null, muscle: null },
          rightLeg: { fat: null, muscle: null }
        },
        notes: null
      },

      // Beslenme bilgileri - JSON
      nutrition: {
        dailyCalories: null,
        proteinIntake: null,
        carbIntake: null,
        fatIntake: null,
        fiberIntake: null,
        waterIntake: null,
        mealCount: null,
        snackCount: null,
        fastingHours: null,
        dietType: null,
        supplementsUsed: null,
        notes: null
      },

      // Aktivite bilgileri - JSON
      activity: {
        exerciseType: null,
        exerciseFrequency: null,
        exerciseDuration: null,
        dailySteps: null,
        sleepHours: null,
        stressLevel: null,
        physicalActivityLevel: null,
        notes: null
      },

      // Hedefler ve motivasyon - JSON
      goals: {
        primaryGoals: null,
        motivationLevel: null,
        previousDietExperience: null,
        generalNotes: null
      },
      
      // Mevcut durum - JSON
      currentStatus: {
        weight: validatedData.currentWeight || null,
        bmi: null, // Hesaplanacak
        lastVisit: null,
        isActive: true,
        adherenceRate: null,
        motivation: null
      },
      
      // Güvenlik - JSON
      security: {
        loginAttempts: 0,
        lastLogin: null,
        isActive: true,
        emailVerified: false
      },
      
      // KVKK onayı - JSON (opsiyonel)
      consent: null
    };

    console.log('Patient data hazırlandı:', {
      email: patientData.email,
      firstName: patientData.personal.firstName,
      lastName: patientData.personal.lastName,
      timestamp: new Date().toISOString()
    });

    // Create patient with new schema
    const patient = await prisma.patient.create({
      data: patientData
    });

    console.log('Patient oluşturuldu:', {
      id: patient.id,
      email: patient.email,
      timestamp: new Date().toISOString()
    });

    return createApiResponse({
      success: true,
      message: 'Danışan başarıyla oluşturuldu',
      data: {
        patientId: patient.id,
        email: patient.email,
        tempPassword: validatedData.tempPassword
      }
    });

  } catch (error) {
    console.error('❌ Patient creation error:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: process.env.NODE_ENV === 'development' ? error instanceof Error ? error.stack : undefined : undefined,
      timestamp: new Date().toISOString()
    });
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
}

// GET all patients - YENİ SCHEMA
export async function GET(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Yetkilendirme gerekli'
      }, 401);
    }
    
    // Role kontrolü
    if (!authService.hasPermission(auth.user!.role, UserRole.DIETITIAN)) {
      return createApiResponse({
        success: false,
        error: 'Yetki yetersiz'
      }, 403);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    const patients = await prisma.patient.findMany({
      orderBy: { createdAt: 'desc' }
    });

    // Transform data for frontend
    const transformedPatients = patients.map((patient: any) => {
      const personal = patient.personal || {};
      const healthProfile = patient.healthProfile || {};
      const currentStatus = patient.currentStatus || {};
      const security = patient.security || {};
      
      return {
        id: patient.id,
        email: patient.email,
        firstName: personal.firstName || '',
        lastName: personal.lastName || '',
        phone: personal.phone || '',
        dateOfBirth: personal.dateOfBirth || null,
        gender: personal.gender || '',
        currentWeight: currentStatus.weight || null,
        targetWeight: healthProfile.targetWeight || null,
        height: healthProfile.height || null,
        allergies: healthProfile.allergies || [],
        medicalConditions: healthProfile.conditions || [],
        medications: healthProfile.medications || [],
        isActive: security.isActive !== false,
        createdAt: patient.createdAt,
        updatedAt: patient.updatedAt
      };
    });

    return createApiResponse({
      success: true,
      data: transformedPatients
    });

  } catch (error) {
    console.error('❌ Get patients error:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: process.env.NODE_ENV === 'development' ? error instanceof Error ? error.stack : undefined : undefined,
      timestamp: new Date().toISOString()
    });
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
} 