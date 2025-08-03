import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';

// GET specific patient data
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let prisma: PrismaClient | null = null;
  
  try {
    const patientId = params.id;
    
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

    // JSON fields'leri parse et
    const personal = patient.personal || {};
    const healthProfile = patient.healthProfile || {};
    const currentStatus = patient.currentStatus || {};
    const security = patient.security || {};
    const consent = patient.consent || {};

    console.log('🔍 Patient data structure for dashboard:', {
      id: patient.id,
      personal: personal,
      healthProfile: healthProfile,
      currentStatus: currentStatus,
      security: security,
      consent: consent
    });

    // Get weight records (if Visit model is being used)
    let weightRecords = [];
    try {
      weightRecords = await (prisma as any).visit.findMany({
        where: { 
          patientId: patientId,
          'dataFlags.hasAnthropometric': true
        },
        orderBy: { visitDate: 'desc' },
        take: 30
      });
    } catch (error) {
      console.log('Weight records not found or Visit model not available');
    }

    // Calculate patient stats
    const currentWeight = currentStatus.weight || healthProfile.initialWeight || null;
    const initialWeight = healthProfile.initialWeight || null;
    const targetWeight = healthProfile.targetWeight || null;
    const height = healthProfile.height || null;
    
    const bmi = height && currentWeight ? 
      Math.round((currentWeight / Math.pow(height / 100, 2)) * 10) / 10 : null;
    
    const weightLoss = initialWeight && currentWeight ? 
      Math.round((initialWeight - currentWeight) * 10) / 10 : 0;
    
    const progressPercentage = initialWeight && targetWeight && currentWeight ?
      Math.round(((initialWeight - currentWeight) / (initialWeight - targetWeight)) * 100) : 0;

    // Prepare response data with correct JSON structure
    const patientData = {
      // Basic info from personal JSON
      id: patient.id,
      firstName: personal.firstName || '',
      lastName: personal.lastName || '',
      email: patient.email,
      phone: personal.phone || '',
      dateOfBirth: personal.dateOfBirth || null,
      gender: personal.gender || '',
      height: height,
      
      // Weight data from healthProfile and currentStatus
      currentWeight,
      initialWeight,
      targetWeight,
      weightLoss,
      bmi,
      progressPercentage: Math.min(Math.max(progressPercentage, 0), 100),
      
      // Medical info from healthProfile
      allergies: healthProfile.allergies || [],
      medicalConditions: healthProfile.conditions || [],
      medications: healthProfile.medications || [],
      
      // Status from security JSON
      status: security.isActive ? 'ACTIVE' : 'INACTIVE',
      isActive: security.isActive || false,
      emailVerified: security.emailVerified || false,
      
      // Related data (empty arrays if not available)
      weightRecords: weightRecords.map((record: any) => ({
        id: record.id,
        weight: record.measurements?.anthropometric?.weight || null,
        bodyFat: record.measurements?.tanita?.bodyFat || null,
        muscleMass: record.measurements?.tanita?.muscleMass || null,
        notes: record.notes?.clinicalNotes || '',
        date: record.visitDate,
        createdAt: record.createdAt
      })),
      
      dietPlans: [], // Will be implemented later
      consultations: [], // Will be implemented later
      
      // KVKK from consent JSON
      kvkkConsent: consent,
      
      // Timestamps
      createdAt: patient.createdAt,
      updatedAt: patient.updatedAt
    };

    return createApiResponse({
      success: true,
      data: patientData
    });

  } catch (error) {
    return handleApiError(error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
}

// UPDATE patient data
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let prisma: PrismaClient | null = null;
  
  try {
    const patientId = params.id;
    const body = await request.json();
    
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prisma = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Get current patient data
    const patient = await (prisma as any).patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Danışan bulunamadı'
      }, 404);
    }

    // Parse current JSON fields
    const personal = patient.personal || {};
    const healthProfile = patient.healthProfile || {};
    const currentStatus = patient.currentStatus || {};

    // Update with new data
    const updatedPatient = await (prisma as any).patient.update({
      where: { id: patientId },
      data: {
        personal: {
          ...personal,
          phone: body.phone || personal.phone
        },
        healthProfile: {
          ...healthProfile,
          targetWeight: body.targetWeight ? parseFloat(body.targetWeight) : healthProfile.targetWeight,
          allergies: body.allergies || healthProfile.allergies,
          conditions: body.medicalConditions || healthProfile.conditions,
          medications: body.medications || healthProfile.medications
        },
        currentStatus: {
          ...currentStatus,
          weight: body.currentWeight ? parseFloat(body.currentWeight) : currentStatus.weight
        },
        updatedAt: new Date()
      }
    });

    return createApiResponse({
      success: true,
      message: 'Danışan bilgileri güncellendi',
      data: {
        id: updatedPatient.id,
        personal: updatedPatient.personal,
        healthProfile: updatedPatient.healthProfile,
        currentStatus: updatedPatient.currentStatus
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