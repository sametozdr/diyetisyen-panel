import { NextRequest, NextResponse } from 'next/server';

interface RateLimitEntry {
  count: number;
  firstRequest: number;
  lastRequest: number;
}

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  skipIf?: (req: NextRequest) => boolean;
  keyGenerator?: (req: NextRequest) => string;
  message?: string;
}

class RateLimiter {
  private store = new Map<string, RateLimitEntry>();
  private cleanupInterval: NodeJS.Timeout;

  constructor() {
    // Her 5 dakikada bir eski kayıtları temizle
    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, 5 * 60 * 1000);
  }

  /**
   * Eski rate limit kayıtlarını temizle
   */
  private cleanup(): void {
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 dakika
    
    Array.from(this.store.entries()).forEach(([key, entry]) => {
      if (now - entry.lastRequest > windowMs) {
        this.store.delete(key);
      }
    });
  }

  /**
   * Rate limit kontrolü yap
   */
  check(req: NextRequest, options: RateLimitOptions): {
    allowed: boolean;
    remaining: number;
    resetTime: number;
    limit: number;
  } {
    // Development'ta skip et (opsiyonel)
    if (process.env.SKIP_RATE_LIMITING === 'true' && process.env.NODE_ENV === 'development') {
      return {
        allowed: true,
        remaining: options.maxRequests,
        resetTime: Date.now() + options.windowMs,
        limit: options.maxRequests
      };
    }

    // Skip condition kontrolü
    if (options.skipIf && options.skipIf(req)) {
      return {
        allowed: true,
        remaining: options.maxRequests,
        resetTime: Date.now() + options.windowMs,
        limit: options.maxRequests
      };
    }

    const key = options.keyGenerator ? options.keyGenerator(req) : this.getDefaultKey(req);
    const now = Date.now();

    let entry = this.store.get(key);

    if (!entry) {
      // İlk istek
      entry = {
        count: 1,
        firstRequest: now,
        lastRequest: now
      };
      this.store.set(key, entry);
      
      return {
        allowed: true,
        remaining: options.maxRequests - 1,
        resetTime: now + options.windowMs,
        limit: options.maxRequests
      };
    }

    // Window süresi geçmişse sıfırla
    if (now - entry.firstRequest > options.windowMs) {
      entry = {
        count: 1,
        firstRequest: now,
        lastRequest: now
      };
      this.store.set(key, entry);
      
      return {
        allowed: true,
        remaining: options.maxRequests - 1,
        resetTime: now + options.windowMs,
        limit: options.maxRequests
      };
    }

    // Sayacı artır
    entry.count++;
    entry.lastRequest = now;
    this.store.set(key, entry);

    const remaining = Math.max(0, options.maxRequests - entry.count);
    const resetTime = entry.firstRequest + options.windowMs;

    return {
      allowed: entry.count <= options.maxRequests,
      remaining,
      resetTime,
      limit: options.maxRequests
    };
  }

  /**
   * Varsayılan key generator (IP + endpoint)
   */
  private getDefaultKey(req: NextRequest): string {
    const ip = this.getClientIP(req);
    const endpoint = req.nextUrl.pathname;
    return `${ip}:${endpoint}`;
  }

  /**
   * Client IP adresini al
   */
  private getClientIP(req: NextRequest): string {
    const forwarded = req.headers.get('x-forwarded-for');
    const realIp = req.headers.get('x-real-ip');
    const cfConnectingIp = req.headers.get('cf-connecting-ip');
    
    if (forwarded) {
      return forwarded.split(',')[0].trim();
    }
    
    if (realIp) {
      return realIp;
    }
    
    if (cfConnectingIp) {
      return cfConnectingIp;
    }
    
    return req.ip || 'unknown';
  }

  /**
   * Rate limit response oluştur
   */
  createRateLimitResponse(result: ReturnType<typeof this.check>, message?: string): NextResponse {
    const response = NextResponse.json(
      {
        error: 'TOO_MANY_REQUESTS',
        message: message || 'Çok fazla istek gönderdiniz. Lütfen daha sonra tekrar deneyin.',
        retryAfter: Math.ceil((result.resetTime - Date.now()) / 1000)
      },
      { status: 429 }
    );

    // Rate limit headers ekle
    response.headers.set('X-RateLimit-Limit', result.limit.toString());
    response.headers.set('X-RateLimit-Remaining', result.remaining.toString());
    response.headers.set('X-RateLimit-Reset', result.resetTime.toString());
    response.headers.set('Retry-After', Math.ceil((result.resetTime - Date.now()) / 1000).toString());

    return response;
  }

  /**
   * Destroyer - cleanup interval'ı temizle
   */
  destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}

// Singleton instance
export const rateLimiter = new RateLimiter();

/**
 * Login endpoint'leri için özel rate limiter
 */
export function createLoginRateLimit() {
  return {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 dakika
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '5'), // 5 deneme
    keyGenerator: (req: NextRequest) => {
      const ip = rateLimiter['getClientIP'](req);
      const email = req.headers.get('x-login-email') || 'unknown';
      return `login:${ip}:${email}`;
    },
    message: 'Çok fazla giriş denemesi yaptınız. 15 dakika sonra tekrar deneyin.'
  };
}

/**
 * API endpoint'leri için genel rate limiter
 */
export function createAPIRateLimit() {
  return {
    windowMs: 60 * 1000, // 1 dakika
    maxRequests: parseInt(process.env.API_RATE_LIMIT_RPM || '100'), // 100 istek/dakika
    message: 'API istek limitini aştınız. Lütfen daha yavaş istek gönderin.'
  };
}

/**
 * File upload için rate limiter
 */
export function createUploadRateLimit() {
  return {
    windowMs: 60 * 1000, // 1 dakika
    maxRequests: 10, // 10 upload/dakika
    message: 'Çok fazla dosya yükleme denemesi. Lütfen bekleyin.'
  };
}

/**
 * Middleware helper function
 */
export function withRateLimit(options: RateLimitOptions) {
  return (req: NextRequest) => {
    const result = rateLimiter.check(req, options);
    
    if (!result.allowed) {
      return rateLimiter.createRateLimitResponse(result, options.message);
    }
    
    return null; // İzin verildi, devam et
  };
} 