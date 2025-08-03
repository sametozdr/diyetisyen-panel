import { NextRequest } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { createApiResponse, handleApiError } from '@/lib/error-handler';
import { fixDatabaseUrl } from '@/lib/db-utils';
import { authService } from '@/lib/auth';
import { UserRole } from '@/types/enums';

// CREATE new visit - YENİ JSON SCHEMA ile
export async function POST(request: NextRequest) {
  let prismaClient: PrismaClient | null = null;
  
  try {
    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Oturum geçersiz'
      }, 401);
    }

    // Role kontrolü - sadece ADMIN ve DIETITIAN visit oluşturabilir
    if (!authService.hasPermission(auth.user!.role, UserRole.DIETITIAN)) {
      return createApiResponse({
        success: false,
        error: 'Bu işlem için yetkiniz yok'
      }, 403);
    }

    const body = await request.json();
    const { patientId, visitData, measurements } = body;

    if (!patientId) {
      return createApiResponse({
        success: false,
        error: 'Patient ID gerekli'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prismaClient = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Patient kontrolü
    const patient = await prismaClient.patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return createApiResponse({
        success: false,
        error: 'Hasta bulunamadı'
      }, 404);
    }

    const dietitianId = auth.user!.userId;
    
    // Yeni JSON-based schema'ya uygun visit oluştur
    const visit = await prismaClient.visit.create({
      data: {
        patientId,
        dietitianId,
        visitInfo: {
          type: visitData?.visitType || 'routine',
          duration: visitData?.duration ? parseInt(visitData.duration) : null,
          complaint: visitData?.complaint || null,
          assessment: visitData?.assessment || null,
          motivation: visitData?.motivation || null,
          compliance: visitData?.compliance || null,
          progress: visitData?.progress || null
        },
        measurements: {
          anthropometric: measurements?.anthropometric || {},
          tanita: measurements?.tanita || {},
          biochemical: measurements?.biochemical || {},
          nutrition: measurements?.nutrition || {},
          activity: measurements?.activity || {},
          custom: measurements?.custom || {}
        },
        notes: {
          recommendations: visitData?.recommendations || null,
          nextSteps: visitData?.nextSteps || null,
          clinicalNotes: visitData?.clinicalNotes || null,
          nextAppointment: visitData?.nextAppointment || null
        },
        dataFlags: {
          hasAnthropometric: !!(measurements?.anthropometric && Object.keys(measurements.anthropometric).length > 0),
          hasTanita: !!(measurements?.tanita && Object.keys(measurements.tanita).length > 0),
          hasBiochemical: !!(measurements?.biochemical && Object.keys(measurements.biochemical).length > 0),
          hasNutrition: !!(measurements?.nutrition && Object.keys(measurements.nutrition).length > 0),
          hasActivity: !!(measurements?.activity && Object.keys(measurements.activity).length > 0)
        }
      }
    });

    return createApiResponse({
      success: true,
      message: 'Ziyaret başarıyla kaydedildi',
      data: {
        visitId: visit.id,
        visitDate: visit.visitDate,
        patientId: visit.patientId,
        dietitianId: visit.dietitianId
      }
    });

  } catch (error) {
    console.error('Visit creation error:', error);
    return handleApiError(error);
  } finally {
    if (prismaClient) {
      await prismaClient.$disconnect();
    }
  }
}

// GET patient visits
export async function GET(request: NextRequest) {
  let prismaClient: PrismaClient | null = null;
  
  try {
    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Oturum geçersiz'
      }, 401);
    }

    const url = new URL(request.url);
    const patientId = url.searchParams.get('patientId');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    if (!patientId) {
      return createApiResponse({
        success: false,
        error: 'Patient ID gerekli'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prismaClient = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Hasta ziyaretlerini getir
    const visits = await prismaClient.visit.findMany({
      where: { patientId },
      orderBy: { visitDate: 'desc' },
      take: limit,
      skip: offset
    });

    // Toplam sayı
    const totalCount = await prismaClient.visit.count({
      where: { patientId }
    });

    return createApiResponse({
      success: true,
      data: {
        visits,
        pagination: {
          total: totalCount,
          limit,
          offset,
          hasMore: (offset + limit) < totalCount
        }
      }
    });

  } catch (error) {
    console.error('Visit fetch error:', error);
    return handleApiError(error);
  } finally {
    if (prismaClient) {
      await prismaClient.$disconnect();
    }
  }
}

// UPDATE visit
export async function PUT(request: NextRequest) {
  let prismaClient: PrismaClient | null = null;
  
  try {
    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Oturum geçersiz'
      }, 401);
    }

    const body = await request.json();
    const { visitId, visitData, measurements } = body;

    if (!visitId) {
      return createApiResponse({
        success: false,
        error: 'Visit ID gerekli'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prismaClient = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Mevcut visit'i kontrol et
    const existingVisit = await prismaClient.visit.findUnique({
      where: { id: visitId }
    });

    if (!existingVisit) {
      return createApiResponse({
        success: false,
        error: 'Ziyaret bulunamadı'
      }, 404);
    }

    // Sadece visit sahibi güncelleyebilir
    if (existingVisit.dietitianId !== auth.user!.userId && auth.user!.role !== UserRole.ADMIN) {
      return createApiResponse({
        success: false,
        error: 'Bu ziyareti güncelleme yetkiniz yok'
      }, 403);
    }

    // Visit güncelle
    const updatedVisit = await prismaClient.visit.update({
      where: { id: visitId },
      data: {
        visitInfo: visitData ? {
          ...(existingVisit.visitInfo as any),
          ...visitData
        } : existingVisit.visitInfo,
        measurements: measurements ? {
          ...(existingVisit.measurements as any),
          ...measurements
        } : existingVisit.measurements,
        dataFlags: {
          hasAnthropometric: !!(measurements?.anthropometric && Object.keys(measurements.anthropometric).length > 0),
          hasTanita: !!(measurements?.tanita && Object.keys(measurements.tanita).length > 0),
          hasBiochemical: !!(measurements?.biochemical && Object.keys(measurements.biochemical).length > 0),
          hasNutrition: !!(measurements?.nutrition && Object.keys(measurements.nutrition).length > 0),
          hasActivity: !!(measurements?.activity && Object.keys(measurements.activity).length > 0)
        }
      }
    });

    return createApiResponse({
      success: true,
      message: 'Ziyaret başarıyla güncellendi',
      data: updatedVisit
    });

  } catch (error) {
    console.error('Visit update error:', error);
    return handleApiError(error);
  } finally {
    if (prismaClient) {
      await prismaClient.$disconnect();
    }
  }
}

// DELETE visit
export async function DELETE(request: NextRequest) {
  let prismaClient: PrismaClient | null = null;
  
  try {
    // Authentication kontrolü
    const auth = await authService.authenticateRequest(request);
    if (!auth.isAuthenticated) {
      return createApiResponse({
        success: false,
        error: 'Oturum geçersiz'
      }, 401);
    }

    // Sadece ADMIN visit silebilir
    if (auth.user!.role !== UserRole.ADMIN) {
      return createApiResponse({
        success: false,
        error: 'Bu işlem için yetkiniz yok'
      }, 403);
    }

    const url = new URL(request.url);
    const visitId = url.searchParams.get('visitId');

    if (!visitId) {
      return createApiResponse({
        success: false,
        error: 'Visit ID gerekli'
      }, 400);
    }

    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    prismaClient = new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });

    // Visit'in varlığını kontrol et
    const existingVisit = await prismaClient.visit.findUnique({
      where: { id: visitId }
    });

    if (!existingVisit) {
      return createApiResponse({
        success: false,
        error: 'Ziyaret bulunamadı'
      }, 404);
    }

    // Visit'i sil
    await prismaClient.visit.delete({
      where: { id: visitId }
    });

    return createApiResponse({
      success: true,
      message: 'Ziyaret başarıyla silindi'
    });

  } catch (error) {
    console.error('Visit delete error:', error);
    return handleApiError(error);
  } finally {
    if (prismaClient) {
      await prismaClient.$disconnect();
    }
  }
} 