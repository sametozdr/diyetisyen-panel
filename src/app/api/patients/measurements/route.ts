import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auditService } from '@/lib/audit'

// =======================================================
// BASİT VE HIZLI VERİ GİRİŞİ API'Sİ
// Tüm veriler tek dokümanda - hiç karmaşıklık yok
// =======================================================

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { 
      patientId,
      visit,           // Ziyaret bilgileri
      anthropometric,  // Antropometrik ölçümler
      tanita,         // Tanita vücut analizi
      biochemical,    // Kan değerleri
      nutrition,      // Beslenme verileri
      activity        // Aktivite verileri
    } = data

    // Basit doğrulama
    if (!patientId) {
      return NextResponse.json(
        { success: false, error: 'Patient ID gerekli' },
        { status: 400 }
      )
    }

    // Hastanın varlığını kontrol et
    const patient = await prisma.patient.findUnique({
      where: { id: patientId }
    })

    if (!patient) {
      return NextResponse.json(
        { success: false, error: 'Hasta bulunamadı' },
        { status: 404 }
      )
    }

    // Diyetisyen ID'si (şu anda sabit, sonra auth'dan gelecek)
    const dietitianId = '000000000000000000000001' // Mock ID

    // ===============================================
    // TÜM VERİLERİ TEK DOKÜMANDA KAYDET
    // ===============================================
    
    // Ziyaret bilgileri
    const visitInfo = {
      type: visit?.visitType || 'routine',
      duration: visit?.duration ? parseInt(visit.duration) : null,
      complaint: visit?.patientComplaint || null,
      assessment: visit?.generalAssessment || null,
      motivation: visit?.patientMotivation ? parseInt(visit.patientMotivation) : null,
      compliance: visit?.complianceLevel ? parseInt(visit.complianceLevel) : null,
      progress: visit?.overallProgress || null
    }

    // Tüm ölçüm verilerini organize et
    const measurements = {
      // Antropometrik veriler
      anthropometric: anthropometric ? {
        height: anthropometric.height ? parseFloat(anthropometric.height) : null,
        weight: anthropometric.weight ? parseFloat(anthropometric.weight) : null,
        bmi: (anthropometric.height && anthropometric.weight) ? 
          parseFloat(anthropometric.weight) / Math.pow(parseFloat(anthropometric.height) / 100, 2) : null,
        waistCircumference: anthropometric.waistCircumference ? parseFloat(anthropometric.waistCircumference) : null,
        hipCircumference: anthropometric.hipCircumference ? parseFloat(anthropometric.hipCircumference) : null,
        neckCircumference: anthropometric.neckCircumference ? parseFloat(anthropometric.neckCircumference) : null,
        armCircumference: anthropometric.armCircumference ? parseFloat(anthropometric.armCircumference) : null,
        notes: anthropometric.notes || null
      } : null,

      // Tanita vücut analizi
      tanita: tanita ? {
        bodyFatPercentage: tanita.bodyFatPercentage ? parseFloat(tanita.bodyFatPercentage) : null,
        muscleMass: tanita.muscleMass ? parseFloat(tanita.muscleMass) : null,
        boneMass: tanita.boneMass ? parseFloat(tanita.boneMass) : null,
        bodyWaterPercentage: tanita.bodyWaterPercentage ? parseFloat(tanita.bodyWaterPercentage) : null,
        bmr: tanita.bmr ? parseInt(tanita.bmr) : null,
        visceralFatLevel: tanita.visceralFatLevel ? parseInt(tanita.visceralFatLevel) : null,
        proteinPercentage: tanita.proteinPercentage ? parseFloat(tanita.proteinPercentage) : null,
        mineralPercentage: tanita.mineralPercentage ? parseFloat(tanita.mineralPercentage) : null,
        bodyAge: tanita.bodyAge ? parseInt(tanita.bodyAge) : null,
        subcutaneousFat: tanita.subcutaneousFat ? parseFloat(tanita.subcutaneousFat) : null,
        metabolicAge: tanita.metabolicAge ? parseInt(tanita.metabolicAge) : null,
        notes: tanita.notes || null
      } : null,

      // Biyokimyasal veriler
      biochemical: biochemical ? {
        glucose: biochemical.glucose ? parseFloat(biochemical.glucose) : null,
        hba1c: biochemical.hba1c ? parseFloat(biochemical.hba1c) : null,
        totalCholesterol: biochemical.totalCholesterol ? parseFloat(biochemical.totalCholesterol) : null,
        ldlCholesterol: biochemical.ldlCholesterol ? parseFloat(biochemical.ldlCholesterol) : null,
        hdlCholesterol: biochemical.hdlCholesterol ? parseFloat(biochemical.hdlCholesterol) : null,
        triglycerides: biochemical.triglycerides ? parseFloat(biochemical.triglycerides) : null,
        tsh: biochemical.tsh ? parseFloat(biochemical.tsh) : null,
        vitaminD: biochemical.vitaminD ? parseFloat(biochemical.vitaminD) : null,
        vitaminB12: biochemical.vitaminB12 ? parseFloat(biochemical.vitaminB12) : null,
        ferritin: biochemical.ferritin ? parseFloat(biochemical.ferritin) : null,
        creatinine: biochemical.creatinine ? parseFloat(biochemical.creatinine) : null,
        alt: biochemical.alt ? parseInt(biochemical.alt) : null,
        ast: biochemical.ast ? parseInt(biochemical.ast) : null,
        testDate: new Date(),
        notes: biochemical.notes || null
      } : null,

      // Beslenme analizi
      nutrition: nutrition ? {
        dailyCalories: nutrition.dailyCalories ? parseInt(nutrition.dailyCalories) : null,
        proteinIntake: nutrition.proteinIntake ? parseFloat(nutrition.proteinIntake) : null,
        carbIntake: nutrition.carbIntake ? parseFloat(nutrition.carbIntake) : null,
        fatIntake: nutrition.fatIntake ? parseFloat(nutrition.fatIntake) : null,
        fiberIntake: nutrition.fiberIntake ? parseFloat(nutrition.fiberIntake) : null,
        waterIntake: nutrition.waterIntake ? parseFloat(nutrition.waterIntake) : null,
        mealCount: nutrition.mealCount ? parseInt(nutrition.mealCount) : null,
        snackCount: nutrition.snackCount ? parseInt(nutrition.snackCount) : null,
        fastingHours: nutrition.fastingHours ? parseInt(nutrition.fastingHours) : null,
        dietType: nutrition.dietType || null,
        supplementsUsed: nutrition.supplementsUsed || null,
        notes: nutrition.notes || null
      } : null,

      // Fiziksel aktivite
      activity: activity ? {
        exerciseType: activity.exerciseType || null,
        exerciseFrequency: activity.exerciseFrequency ? parseInt(activity.exerciseFrequency) : null,
        exerciseDuration: activity.exerciseDuration ? parseInt(activity.exerciseDuration) : null,
        dailySteps: activity.dailySteps ? parseInt(activity.dailySteps) : null,
        sleepHours: activity.sleepHours ? parseFloat(activity.sleepHours) : null,
        stressLevel: activity.stressLevel ? parseInt(activity.stressLevel) : null,
        physicalActivityLevel: activity.physicalActivityLevel || null,
        notes: activity.notes || null
      } : null
    }

    // Notlar ve öneriler
    const notes = {
      recommendations: visit?.recommendations || null,
      nextSteps: visit?.nextSteps || null,
      clinicalNotes: visit?.clinicalNotes || null,
      nextAppointmentDate: visit?.nextAppointmentDate ? new Date(visit.nextAppointmentDate) : null
    }

    // Hangi veri türlerinin olduğunu işaretle (performans için)
    const dataFlags = {
      hasAnthropometric: !!anthropometric,
      hasTanita: !!tanita,
      hasBiochemical: !!biochemical,
      hasNutrition: !!nutrition,
      hasActivity: !!activity
    }

    // ===============================================
    // TEK İŞLEMDE TÜM VERİYİ KAYDET
    // ===============================================
    const visitRecord = await (prisma as any).visit.create({
      data: {
        patientId,
        dietitianId,
        visitInfo,
        measurements,
        notes,
        dataFlags
      }
    })

    // ===============================================
    // HASTA DURUMUNU GÜNCELLE (Opsiyonel)
    // ===============================================
    if (measurements.anthropometric?.weight) {
      const currentStatus = {
        weight: measurements.anthropometric.weight,
        bmi: measurements.anthropometric.bmi,
        lastVisit: new Date(),
        isActive: true,
        adherenceRate: visitInfo.compliance || null,
        motivation: visitInfo.motivation || null
      }

             await (prisma as any).patient.update({
         where: { id: patientId },
         data: { currentStatus }
       })
    }

         // ===============================================
     // AUDIT LOG (TODO: Fix audit service interface)
     // ===============================================
     try {
       console.log('Visit created:', {
         visitId: visitRecord.id,
         patientId,
         dietitianId,
         dataTypes: Object.keys(dataFlags).filter(key => dataFlags[key as keyof typeof dataFlags])
       })
     } catch (auditError) {
       console.warn('Audit log failed:', auditError)
       // Audit hatası ana işlemi durdurmaz
     }

    // ===============================================
    // BAŞARILI YANIT
    // ===============================================
    return NextResponse.json({
      success: true,
      data: {
        visitId: visitRecord.id,
        patientId,
        visitDate: visitRecord.visitDate,
        dataTypes: dataFlags
      },
      message: 'Veriler başarıyla kaydedildi'
    })

  } catch (error) {
    console.error('Visit creation error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Veri kaydetme sırasında hata oluştu',
        details: process.env.NODE_ENV === 'development' ? error : undefined
      },
      { status: 500 }
    )
  }
}

// =======================================================
// VERİ OKUMA API'Sİ - Basit ve hızlı
// =======================================================
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patientId')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (!patientId) {
      return NextResponse.json(
        { success: false, error: 'Patient ID gerekli' },
        { status: 400 }
      )
    }

         // Hasta ziyaretlerini getir - tek sorgu
     const visits = await (prisma as any).visit.findMany({
       where: { patientId },
       orderBy: { visitDate: 'desc' },
       take: limit,
       skip: offset
     })

     // Toplam sayı için ayrı sorgu
     const totalCount = await (prisma as any).visit.count({
       where: { patientId }
     })

    return NextResponse.json({
      success: true,
      data: visits,
      pagination: {
        total: totalCount,
        limit,
        offset,
        hasMore: (offset + limit) < totalCount
      }
    })

  } catch (error) {
    console.error('Visit fetch error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Veri okuma sırasında hata oluştu' 
      },
      { status: 500 }
    )
  }
} 