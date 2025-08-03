import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';

// ADD new weight record using Visit model
export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    const body = await request.json();
    const { patientId, weight, bodyFat, muscleMass, notes } = body;

    if (!patientId || !weight) {
      return createApiResponse({
        success: false,
        error: 'Patient ID ve kilo bilgisi gereklidir'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Verify patient exists and get current data
    const patient = await (prisma as any).patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Danışan bulunamadı'
      }, 404);
    }

    // Parse current patient data
    const currentStatus = patient.currentStatus || {};
    const healthProfile = patient.healthProfile || {};

    // Create weight record as a Visit entry
    const visitData = {
      patientId,
      dietitianId: 'system-weight-record', // System generated weight record
      visitDate: new Date(),
      visitInfo: {
        type: 'WEIGHT_RECORD',
        duration: 0,
        complaint: null,
        assessment: 'Kilo kaydı',
        motivation: null,
        compliance: null,
        progress: weight !== currentStatus.weight ? 'weight_change' : 'no_change'
      },
      measurements: {
        anthropometric: {
          weight: parseFloat(weight),
          height: healthProfile.height || null,
          bmi: healthProfile.height ? Math.round((parseFloat(weight) / Math.pow(healthProfile.height / 100, 2)) * 10) / 10 : null,
          waist: null,
          hip: null
        },
        tanita: bodyFat || muscleMass ? {
          bodyFat: bodyFat ? parseFloat(bodyFat) : null,
          muscleMass: muscleMass ? parseFloat(muscleMass) : null,
          boneMass: null,
          bodyWater: null,
          bmr: null,
          visceralFat: null
        } : {},
        custom: {}
      },
      notes: {
        clinicalNotes: notes || '',
        recommendations: [],
        nextSteps: [],
        nextAppointment: null
      },
      dataFlags: {
        hasAnthropometric: true,
        hasTanita: !!(bodyFat || muscleMass),
        hasBiochemical: false,
        hasNutrition: false,
        hasActivity: false
      }
    };

    const visit = await (prisma as any).visit.create({
      data: visitData
    });

    // Update patient's current weight in currentStatus JSON
    const updatedCurrentStatus = {
      ...currentStatus,
      weight: parseFloat(weight),
      bmi: healthProfile.height ? Math.round((parseFloat(weight) / Math.pow(healthProfile.height / 100, 2)) * 10) / 10 : currentStatus.bmi,
      lastVisit: new Date().toISOString()
    };

    await (prisma as any).patient.update({
      where: { id: patientId },
      data: {
        currentStatus: updatedCurrentStatus,
        updatedAt: new Date()
      }
    });

    return createApiResponse({
      success: true,
      message: 'Kilo kaydı başarıyla eklendi',
      data: {
        id: visit.id,
        weight: parseFloat(weight),
        bodyFat: bodyFat ? parseFloat(bodyFat) : null,
        muscleMass: muscleMass ? parseFloat(muscleMass) : null,
        notes: notes || '',
        recordDate: visit.visitDate,
        bmi: updatedCurrentStatus.bmi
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

// GET weight records for a patient from Visit model
export async function GET(request: NextRequest) {
  let prisma: PrismaClient | null = null;
  
  try {
    const url = new URL(request.url);
    const patientId = url.searchParams.get('patientId');
    const limit = parseInt(url.searchParams.get('limit') || '30');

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

    // Get weight records from Visit model where hasAnthropometric is true
    const visits = await (prisma as any).visit.findMany({
      where: { 
        patientId: patientId,
        'dataFlags.hasAnthropometric': true
      },
      orderBy: { visitDate: 'desc' },
      take: limit
    });

    const weightRecords = visits.map((visit: any) => ({
      id: visit.id,
      weight: visit.measurements?.anthropometric?.weight || null,
      bodyFat: visit.measurements?.tanita?.bodyFat || null,
      muscleMass: visit.measurements?.tanita?.muscleMass || null,
      bmi: visit.measurements?.anthropometric?.bmi || null,
      notes: visit.notes?.clinicalNotes || '',
      recordDate: visit.visitDate,
      createdAt: visit.createdAt
    }));

    return createApiResponse({
      success: true,
      data: weightRecords
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
} 