import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../../../lib/prisma'
import { PrismaClient, UserRole } from '@prisma/client'
import { authService } from '../../../../lib/auth'
import { fixDatabaseUrl } from '../../../../lib/db-utils'
import { handleApiError, createApiResponse } from '../../../../lib/error-handler'
import { InputSanitizer, nameSchema, emailSchema, passwordSchema } from '../../../../lib/validation'

/**
 * İLK ADMIN KULLANICI OLUŞTURMA - TEK KULLANIMLIK
 * Bu endpoint sadece sistemde hiç admin yoksa çalışır
 */
export async function POST(request: NextRequest) {
  let prisma: PrismaClient | null = null
  
  try {
    // Create Prisma client with fixed URL
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL)
    prisma = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl
        }
      }
    })

    // Mevcut admin var mı kontrol et
    const existingAdmins = await prisma.user.count({
      where: {
        role: UserRole.ADMIN
      }
    })

    if (existingAdmins > 0) {
      return createApiResponse({
        success: false,
        error: 'Sistem zaten kurulmuş. İlk admin kullanıcısı mevcut.'
      }, 403)
    }

    const body = await request.json()
    const { firstName, lastName, email, password } = body

    // Input validation
    const firstNameResult = nameSchema.safeParse(firstName)
    const lastNameResult = nameSchema.safeParse(lastName)
    const emailResult = emailSchema.safeParse(email)
    const passwordResult = passwordSchema.safeParse(password)

    const errors: string[] = []
    if (!firstNameResult.success) errors.push(...firstNameResult.error.issues.map(i => i.message))
    if (!lastNameResult.success) errors.push(...lastNameResult.error.issues.map(i => i.message))
    if (!emailResult.success) errors.push(...emailResult.error.issues.map(i => i.message))
    if (!passwordResult.success) errors.push(...passwordResult.error.issues.map(i => i.message))

    if (errors.length > 0) {
      return createApiResponse({
        success: false,
        error: 'Geçersiz veri girişi',
        details: errors
      }, 400)
    }

    // Sanitization
    const sanitizedFirstName = InputSanitizer.sanitizeGeneral(firstName)
    const sanitizedLastName = InputSanitizer.sanitizeGeneral(lastName)
    const sanitizedEmail = InputSanitizer.normalizeEmail(email)

    // Email zaten kullanılıyor mu?
    const existingUser = await prisma.user.findUnique({
      where: { email: sanitizedEmail }
    })

    if (existingUser) {
      return createApiResponse({
        success: false,
        error: 'Bu e-posta adresi zaten kullanılıyor'
      }, 409)
    }

    // Şifreyi hashle
    const passwordHash = await authService.hashPassword(password)

    // Admin kullanıcısını oluştur
    const adminUser = await prisma.user.create({
      data: {
        email: sanitizedEmail,
        passwordHash,
        role: UserRole.ADMIN,
        isActive: true,
        emailVerified: true,
        emailVerifiedAt: new Date()
      }
    })

    // Diyetisyen profili oluştur
    await prisma.dietitianProfile.create({
      data: {
        userId: adminUser.id,
        firstName: sanitizedFirstName,
        lastName: sanitizedLastName,
        licenseNumber: `ADMIN-${Date.now()}`, // Geçici license number
        specializations: ['Genel Beslenme', 'Kilo Yönetimi']
      }
    })

    // KVKK onayı oluştur
    await prisma.kvkkConsent.create({
      data: {
        userId: adminUser.id,
        status: 'APPROVED',
        consentDate: new Date(),
        ipAddress: request.headers.get('x-forwarded-for') || 
                   request.headers.get('x-real-ip') || 
                   'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
        dataProcessing: true,
        marketing: false,
        analytics: false,
        thirdParty: false
      }
    })

    console.log('✅ İlk admin kullanıcısı başarıyla oluşturuldu:', sanitizedEmail)

    return createApiResponse({
      success: true,
      message: 'İlk admin kullanıcısı başarıyla oluşturuldu',
      data: {
        adminId: adminUser.id,
        email: adminUser.email,
        role: adminUser.role
      }
    })

  } catch (error) {
    console.error('❌ İlk admin oluşturma hatası:', error)
    return handleApiError(error)
  } finally {
    if (prisma) {
      await prisma.$disconnect()
    }
  }
}

/**
 * Sistem durumu kontrolü
 */
export async function GET() {
  let prisma: PrismaClient | null = null
  
  try {
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL)
    prisma = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl
        }
      }
    })

    const adminCount = await prisma.user.count({
      where: { role: UserRole.ADMIN }
    })

    const userCount = await prisma.user.count()

    return createApiResponse({
      success: true,
      data: {
        isFirstTime: adminCount === 0,
        adminCount,
        totalUsers: userCount,
        needsSetup: adminCount === 0
      }
    })

  } catch (error) {
    return handleApiError(error)
  } finally {
    if (prisma) {
      await prisma.$disconnect()
    }
  }
} 