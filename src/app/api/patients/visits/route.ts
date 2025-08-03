import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { auditService } from '@/lib/audit'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { 
      patientId, 
      visitData,
      measurements 
    } = data

    // Input validation
    if (!patientId) {
      return NextResponse.json(
        { success: false, error: 'Patient ID is required' },
        { status: 400 }
      )
    }

    // Verify patient exists
    const patient = await prisma.patient.findUnique({
      where: { id: patientId }
    })

    if (!patient) {
      return NextResponse.json(
        { success: false, error: 'Patient not found' },
        { status: 404 }
      )
    }

    const dietitianId = 'current-dietitian-id' // TODO: Get from auth context
    
    // Create a new visit for this session
    const visit = await prisma.patientVisit.create({
      data: {
        patientId,
        dietitianId,
        visitType: visitData?.visitType || 'routine',
        duration: visitData?.duration ? parseInt(visitData.duration) : null,
        clinicalNotes: visitData?.clinicalNotes || null,
        patientComplaint: visitData?.patientComplaint || null,
        generalAssessment: visitData?.generalAssessment || null,
        recommendations: visitData?.recommendations || null,
        nextSteps: visitData?.nextSteps || null,
        nextAppointmentDate: visitData?.nextAppointmentDate ? new Date(visitData.nextAppointmentDate) : null,
        patientMotivation: visitData?.patientMotivation ? parseInt(visitData.patientMotivation) : null,
        complianceLevel: visitData?.complianceLevel ? parseInt(visitData.complianceLevel) : null,
        overallProgress: visitData?.overallProgress || null,
        // Hangi verilerin girildiğini işaretle
        hasAnthropometric: !!measurements?.anthropometric,
        hasBiochemical: !!measurements?.biochemical,
        hasNutritional: !!measurements?.nutritional,
        hasClinical: !!measurements?.clinical,
        hasMonitoring: !!measurements?.monitoring,
      }
    })

    const results = []
    const visitId = visit.id

    // Save measurements if provided
    if (measurements?.anthropometric) {
      const anthData = measurements.anthropometric
      const anthropometricRecord = await prisma.anthropometricMeasurement.create({
        data: {
          patientId,
          dietitianId,
          visitId,
          height: anthData.height ? parseFloat(anthData.height) : null,
          weight: anthData.weight ? parseFloat(anthData.weight) : null,
          bmi: anthData.height && anthData.weight ? 
            parseFloat(anthData.weight) / Math.pow(parseFloat(anthData.height) / 100, 2) : null,
          waistCircumference: anthData.waistCircumference ? parseFloat(anthData.waistCircumference) : null,
          hipCircumference: anthData.hipCircumference ? parseFloat(anthData.hipCircumference) : null,
          waistHipRatio: anthData.waistCircumference && anthData.hipCircumference ?
            parseFloat(anthData.waistCircumference) / parseFloat(anthData.hipCircumference) : null,
          bodyFatPercentage: anthData.bodyFatPercentage ? parseFloat(anthData.bodyFatPercentage) : null,
          muscleMass: anthData.muscleMass ? parseFloat(anthData.muscleMass) : null,
          boneDensity: anthData.boneDensity ? parseFloat(anthData.boneDensity) : null,
          metabolicAge: anthData.metabolicAge ? parseInt(anthData.metabolicAge) : null,
          basalMetabolism: anthData.basalMetabolism ? parseInt(anthData.basalMetabolism) : null,
          bodyWaterPercentage: anthData.bodyWaterPercentage ? parseFloat(anthData.bodyWaterPercentage) : null,
          visceralFatLevel: anthData.visceralFatLevel ? parseInt(anthData.visceralFatLevel) : null,
          notes: anthData.notes || null,
        }
      })
      
      // Update visit with measurement ID
      await prisma.patientVisit.update({
        where: { id: visitId },
        data: { anthropometricMeasurementId: anthropometricRecord.id }
      })
      
      results.push({ type: 'anthropometric', id: anthropometricRecord.id })
    }

    // Save other measurements similarly...
    if (measurements?.biochemical) {
      const bioData = measurements.biochemical
      const biochemicalRecord = await prisma.biochemicalParameter.create({
        data: {
          patientId,
          dietitianId,
          visitId,
          albumin: bioData.albumin ? parseFloat(bioData.albumin) : null,
          vitaminD: bioData.vitaminD ? parseFloat(bioData.vitaminD) : null,
          vitaminB12: bioData.vitaminB12 ? parseFloat(bioData.vitaminB12) : null,
          iron: bioData.iron ? parseFloat(bioData.iron) : null,
          ferritin: bioData.ferritin ? parseFloat(bioData.ferritin) : null,
          glucose: bioData.glucose ? parseFloat(bioData.glucose) : null,
          hba1c: bioData.hba1c ? parseFloat(bioData.hba1c) : null,
          cholesterolTotal: bioData.cholesterolTotal ? parseFloat(bioData.cholesterolTotal) : null,
          testDate: bioData.testDate ? new Date(bioData.testDate) : new Date(),
          laboratoryName: bioData.laboratoryName || null,
          notes: bioData.notes || null,
        }
      })
      
      await prisma.patientVisit.update({
        where: { id: visitId },
        data: { biochemicalParameterId: biochemicalRecord.id }
      })
      
      results.push({ type: 'biochemical', id: biochemicalRecord.id })
    }

    // Log the action
    await auditService.log({
      action: 'CREATE',
      resource: 'patient_visit',
      resourceId: visitId,
      userId: dietitianId,
      ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
      userAgent: request.headers.get('user-agent') || '',
      success: true
    })

    return NextResponse.json({
      success: true,
      message: 'Patient visit and measurements saved successfully',
      data: {
        visitId: visit.id,
        visitDate: visit.visitDate,
        measurements: results
      }
    })

  } catch (error) {
    console.error('Error saving patient visit:', error)

    await auditService.log({
      action: 'CREATE',
      resource: 'patient_visit',
      resourceId: null,
      userId: 'current-user-id',
      ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
      userAgent: request.headers.get('user-agent') || '',
      success: false,
      errorMessage: error instanceof Error ? error.message : 'Unknown error'
    })

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

// GET patient visits
export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const patientId = url.searchParams.get('patientId')

    if (!patientId) {
      return NextResponse.json(
        { success: false, error: 'Patient ID is required' },
        { status: 400 }
      )
    }

    const visits = await prisma.patientVisit.findMany({
      where: { patientId },
      orderBy: { visitDate: 'desc' },
      include: {
        // İlişkili ölçümleri de getir - TODO: Implement relations
      }
    })

    return NextResponse.json({
      success: true,
      data: visits
    })

  } catch (error) {
    console.error('Error fetching patient visits:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
} 