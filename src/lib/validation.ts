import { z } from 'zod';

/**
 * KVKK ve güvenlik uyumlu input validation
 */

// Email validation
export const emailSchema = z.string()
  .email('Geçerli bir e-posta adresi giriniz')
  .min(5, 'E-posta en az 5 karakter olmalıdır')
  .max(100, 'E-posta en fazla 100 karakter olabilir');

// Password validation (güçlü şifre politikası)
export const passwordSchema = z.string()
  .min(8, 'Şifre en az 8 karakter olmalıdır')
  .max(128, 'Şifre en fazla 128 karakter olabilir')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
    'Şifre en az 1 küçük harf, 1 büyük harf, 1 rakam ve 1 özel karakter içermelidir');

// Name validation
export const nameSchema = z.string()
  .min(2, 'İsim en az 2 karakter olmalıdır')
  .max(50, 'İsim en fazla 50 karakter olabilir')
  .regex(/^[a-zA-ZğüşıöçĞÜŞİÖÇ\s]+$/, 'İsim sadece harf ve boşluk içerebilir');

// Phone validation (Türkiye)
export const phoneSchema = z.string()
  .regex(/^(\+90|0)?[5][0-9]{9}$/, 'Geçerli bir telefon numarası giriniz');

// Weight/Height validation
export const weightSchema = z.number()
  .min(20, 'Kilo en az 20 kg olabilir')
  .max(300, 'Kilo en fazla 300 kg olabilir');

export const heightSchema = z.number()
  .min(100, 'Boy en az 100 cm olabilir')
  .max(250, 'Boy en fazla 250 cm olabilir');

// Admin login schema
export const adminLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Şifre gereklidir')
});

// Patient login schema
export const patientLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Şifre gereklidir')
});

// Patient registration schema
export const patientRegistrationSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: emailSchema,
  tempPassword: z.string().min(6, 'Geçici şifre en az 6 karakter olmalıdır'),
  phone: phoneSchema.optional(),
  dateOfBirth: z.date().optional(),
  gender: z.enum(['Erkek', 'Kadın', 'Diğer']).optional(),
  height: heightSchema.optional(),
  currentWeight: weightSchema.optional(),
  targetWeight: weightSchema.optional(),
  allergies: z.array(z.string()).optional(),
  medicalConditions: z.array(z.string()).optional(),
  medications: z.array(z.string()).optional()
});

/**
 * Input sanitization functions
 */
export class InputSanitizer {
  /**
   * HTML karakterlerini escape eder (XSS koruması)
   */
  static escapeHtml(unsafe: string): string {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /**
   * SQL injection karakter temizleme
   */
  static sanitizeForDatabase(input: string): string {
    // Prisma kullanıldığı için parametrized queries kullanılmalı
    // Bu fonksiyon yerine Prisma'nın built-in sanitization'ı kullanılmalı
    return input.trim();
  }

  /**
   * Genel input temizleme
   */
  static sanitizeGeneral(input: string): string {
    return input
      .trim()
      .replace(/\s+/g, ' ') // Çoklu boşlukları tek boşluk yap
      .replace(/[<>]/g, ''); // Tehlikeli karakterleri kaldır
  }

  /**
   * Telefon numarası formatı düzenleme
   */
  static formatPhone(phone: string): string {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('90')) {
      return '+' + cleaned;
    } else if (cleaned.startsWith('0')) {
      return '+90' + cleaned.substring(1);
    } else if (cleaned.length === 10) {
      return '+90' + cleaned;
    }
    return phone;
  }

  /**
   * Email normalizing
   */
  static normalizeEmail(email: string): string {
    return email.toLowerCase().trim();
  }
}

/**
 * Rate limiting helper
 */
export class RateLimiter {
  private static attempts: Map<string, { count: number; lastAttempt: number }> = new Map();

  /**
   * Rate limiting kontrolü
   */
  static checkLimit(identifier: string, maxAttempts = 5, windowMs = 15 * 60 * 1000): {
    allowed: boolean;
    remaining: number;
    resetTime: Date;
  } {
    const now = Date.now();
    const key = identifier;
    const record = this.attempts.get(key);

    if (!record || (now - record.lastAttempt) > windowMs) {
      // Yeni pencere başlat
      this.attempts.set(key, { count: 1, lastAttempt: now });
      return {
        allowed: true,
        remaining: maxAttempts - 1,
        resetTime: new Date(now + windowMs)
      };
    }

    if (record.count >= maxAttempts) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: new Date(record.lastAttempt + windowMs)
      };
    }

    // Deneme sayısını artır
    this.attempts.set(key, { 
      count: record.count + 1, 
      lastAttempt: now 
    });

    return {
      allowed: true,
      remaining: maxAttempts - record.count - 1,
      resetTime: new Date(record.lastAttempt + windowMs)
    };
  }

  /**
   * Rate limit sıfırlama
   */
  static resetLimit(identifier: string): void {
    this.attempts.delete(identifier);
  }
} 