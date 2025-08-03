import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { PrismaClient } from '@prisma/client'
import { UserRole } from '../../../../types/enums'
import { authService } from '../../../../lib/auth'
import { fixDatabaseUrl } from '../../../../lib/db-utils'
import { handleApiError, createApiResponse } from '../../../../lib/error-handler'
import { InputSanitizer, nameSchema, emailSchema, passwordSchema } from '../../../../lib/validation'

/**
 * İLK ADMIN KULLANICI OLUŞTURMA - TEK KULLANIMLIK
 * Bu endpoint sadece sistemde hiç admin yoksa çalışır
 */
export async function POST(request: NextRequest) {
  let prismaClient: PrismaClient | null = null
  
  try {
    // Create Prisma client with fixed URL
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL)
    prismaClient = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl
        }
      }
    })

    // Mevcut admin var mı kontrol et - profile.role üzerinden
    const allUsers = await prismaClient.user.findMany({
      select: { profile: true }
    })
    
    const existingAdmins = allUsers.filter(user => {
      const profile = user.profile as any
      return profile?.role === UserRole.ADMIN
    }).length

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
    const existingUser = await prismaClient.user.findUnique({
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
    const adminUser = await prismaClient.user.create({
      data: {
        email: sanitizedEmail,
        passwordHash,
        profile: {
          firstName: firstName,
          lastName: lastName,
          phone: '',
          role: UserRole.ADMIN,
          permissions: ['ALL']
        },
        security: {
          loginAttempts: 0,
          lastLogin: null,
          isActive: true,
          emailVerified: true,
          emailVerifiedAt: new Date()
        }
      }
    })

    console.log('✅ İlk admin kullanıcısı başarıyla oluşturuldu:', sanitizedEmail)

    return createApiResponse({
      success: true,
      message: 'İlk admin kullanıcısı başarıyla oluşturuldu',
      data: {
        adminId: adminUser.id,
        email: adminUser.email,
        role: (adminUser.profile as any).role
      }
    })

  } catch (error) {
    console.error('❌ İlk admin oluşturma hatası:', error)
    return handleApiError(error)
  } finally {
    if (prismaClient) {
      await prismaClient.$disconnect()
    }
  }
}

/**
 * Sistem durumu kontrolü
 */
export async function GET() {
  let prismaClient: PrismaClient | null = null
  
  try {
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL)
    prismaClient = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl
        }
      }
    })

    // Admin sayısını profile.role üzerinden hesapla
    const allUsersForCount = await prismaClient.user.findMany({
      select: { profile: true }
    })
    
    const adminCount = allUsersForCount.filter(user => {
      const profile = user.profile as any
      return profile?.role === UserRole.ADMIN
    }).length

    const userCount = await prismaClient.user.count()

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
    if (prismaClient) {
      await prismaClient.$disconnect()
    }
  }
} 