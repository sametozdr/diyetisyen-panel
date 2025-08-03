import { NextRequest, NextResponse } from 'next/server';
import { rateLimiter, createAPIRateLimit, createLoginRateLimit } from './rate-limiter';

interface SecurityConfig {
  allowedOrigins: string[];
  maxFileSize: number;
  allowedFileTypes: string[];
  enableCORS: boolean;
  enableRateLimit: boolean;
  securityHeaders: boolean;
}

class SecurityMiddleware {
  private config: SecurityConfig;

  constructor() {
    this.config = {
      allowedOrigins: this.parseAllowedOrigins(),
      maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '5242880'), // 5MB
      allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp,application/pdf').split(','),
      enableCORS: true,
      enableRateLimit: process.env.SKIP_RATE_LIMITING !== 'true',
      securityHeaders: true
    };
  }

  /**
   * İzin verilen origin'leri parse et
   */
  private parseAllowedOrigins(): string[] {
    const defaultOrigins = ['http://localhost:3000', 'http://localhost:3001'];
    const envOrigins = process.env.ALLOWED_ORIGINS;
    
    if (!envOrigins) {
      return defaultOrigins;
    }
    
    return envOrigins.split(',').map(origin => origin.trim());
  }

  /**
   * CORS kontrolü
   */
  private checkCORS(req: NextRequest): boolean {
    const origin = req.headers.get('origin');
    
    if (!origin) {
      // Same-origin requests (origin header yok)
      return true;
    }
    
    return this.config.allowedOrigins.includes(origin);
  }

  /**
   * Güvenlik headers'ları ekle
   */
  private addSecurityHeaders(response: NextResponse): void {
    if (!this.config.securityHeaders) return;

    // CORS headers
    const origin = response.headers.get('origin');
    if (origin && this.config.allowedOrigins.includes(origin)) {
      response.headers.set('Access-Control-Allow-Origin', origin);
    } else if (this.config.allowedOrigins.length === 1) {
      response.headers.set('Access-Control-Allow-Origin', this.config.allowedOrigins[0]);
    }
    
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Max-Age', '86400'); // 24 saat

    // Güvenlik headers
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-XSS-Protection', '1; mode=block');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    
    // HTTPS zorunluluğu (production)
    if (process.env.NODE_ENV === 'production') {
      response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    }

    // Content Security Policy
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
      "font-src 'self' fonts.gstatic.com",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join('; ');
    
    response.headers.set('Content-Security-Policy', csp);
  }

  /**
   * Şüpheli aktivite kontrolü
   */
  private detectSuspiciousActivity(req: NextRequest): {
    isSuspicious: boolean;
    reason?: string;
  } {
    const url = req.nextUrl.pathname;
    const userAgent = req.headers.get('user-agent') || '';
    const referer = req.headers.get('referer') || '';

    // SQL injection denemesi
    const sqlPatterns = [
      /(\bunion\b.*\bselect\b)/i,
      /(\bselect\b.*\bfrom\b)/i,
      /(\bdrop\b.*\btable\b)/i,
      /(\binsert\b.*\binto\b)/i,
      /(\bdelete\b.*\bfrom\b)/i,
      /(\bupdate\b.*\bset\b)/i,
      /('|\"|`|;|--|\/\*|\*\/)/
    ];

    for (const pattern of sqlPatterns) {
      if (pattern.test(url) || pattern.test(req.url)) {
        return { isSuspicious: true, reason: 'SQL_INJECTION_ATTEMPT' };
      }
    }

    // XSS denemesi
    const xssPatterns = [
      /<script/i,
      /javascript:/i,
      /vbscript:/i,
      /onload=/i,
      /onerror=/i,
      /onclick=/i
    ];

    for (const pattern of xssPatterns) {
      if (pattern.test(url) || pattern.test(req.url)) {
        return { isSuspicious: true, reason: 'XSS_ATTEMPT' };
      }
    }

    // Bot kontrolü
    const botPatterns = [
      /bot/i,
      /crawler/i,
      /spider/i,
      /scraper/i
    ];

    // Güvenlik tarayıcıları
    const securityScanners = [
      /nikto/i,
      /nmap/i,
      /masscan/i,
      /zap/i,
      /burp/i,
      /sqlmap/i
    ];

    for (const pattern of securityScanners) {
      if (pattern.test(userAgent)) {
        return { isSuspicious: true, reason: 'SECURITY_SCANNER' };
      }
    }

    // Path traversal denemesi
    if (url.includes('../') || url.includes('..\\') || url.includes('%2e%2e')) {
      return { isSuspicious: true, reason: 'PATH_TRAVERSAL' };
    }

    // Admin panel bruteforce
    if (url.includes('/admin') && req.method === 'POST') {
      const ip = this.getClientIP(req);
      // Bu durumda extra rate limiting uygula
      return { isSuspicious: false }; // Rate limiter halleder
    }

    return { isSuspicious: false };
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
    
    return realIp || cfConnectingIp || req.ip || 'unknown';
  }

  /**
   * File upload güvenlik kontrolü
   */
  validateFileUpload(file: File): {
    isValid: boolean;
    error?: string;
  } {
    // Dosya boyutu kontrolü
    if (file.size > this.config.maxFileSize) {
      return {
        isValid: false,
        error: `Dosya boyutu ${this.config.maxFileSize / (1024 * 1024)}MB'dan büyük olamaz`
      };
    }

    // Dosya tipi kontrolü
    if (!this.config.allowedFileTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `İzin verilen dosya tipleri: ${this.config.allowedFileTypes.join(', ')}`
      };
    }

    // Dosya adı güvenlik kontrolü
    const fileName = file.name;
    const dangerousPatterns = [
      /\.\./,
      /[<>:"|?*]/,
      /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(fileName)) {
        return {
          isValid: false,
          error: 'Dosya adı güvenli değil'
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Ana middleware fonksiyonu
   */
  async process(req: NextRequest): Promise<NextResponse | null> {
    // Şüpheli aktivite kontrolü
    const suspiciousCheck = this.detectSuspiciousActivity(req);
    if (suspiciousCheck.isSuspicious) {
      console.warn(`Şüpheli aktivite tespit edildi: ${suspiciousCheck.reason}`, {
        ip: this.getClientIP(req),
        url: req.url,
        userAgent: req.headers.get('user-agent'),
        timestamp: new Date().toISOString()
      });

      return NextResponse.json(
        { 
          error: 'FORBIDDEN',
          message: 'Bu istek engellenmiştir.',
          code: suspiciousCheck.reason
        },
        { status: 403 }
      );
    }

    // CORS kontrolü
    if (this.config.enableCORS && !this.checkCORS(req)) {
      return NextResponse.json(
        { error: 'CORS_ERROR', message: 'Bu domain\'den istek yapmaya izin verilmemiştir.' },
        { status: 403 }
      );
    }

    // Rate limiting
    if (this.config.enableRateLimit) {
      let rateLimitOptions;
      
      if (req.nextUrl.pathname.includes('/auth/')) {
        rateLimitOptions = createLoginRateLimit();
      } else {
        rateLimitOptions = createAPIRateLimit();
      }

      const rateLimitResult = rateLimiter.check(req, rateLimitOptions);
      
      if (!rateLimitResult.allowed) {
        return rateLimiter.createRateLimitResponse(rateLimitResult, rateLimitOptions.message);
      }
    }

    // OPTIONS requests için CORS preflight
    if (req.method === 'OPTIONS') {
      const response = new NextResponse(null, { status: 200 });
      this.addSecurityHeaders(response);
      return response;
    }

    return null; // Middleware geçti, devam et
  }

  /**
   * Response'a güvenlik headers ekle
   */
  enhanceResponse(response: NextResponse): NextResponse {
    this.addSecurityHeaders(response);
    return response;
  }
}

// Singleton instance
export const securityMiddleware = new SecurityMiddleware();

/**
 * API route wrapper - kolay kullanım için
 */
export function withSecurity(handler: (req: NextRequest) => Promise<NextResponse>) {
  return async (req: NextRequest) => {
    // Güvenlik kontrollerini uygula
    const securityResult = await securityMiddleware.process(req);
    if (securityResult) {
      return securityResult; // Güvenlik kontrolü başarısız
    }

    try {
      // Asıl handler'ı çalıştır
      const response = await handler(req);
      
      // Response'a güvenlik headers ekle
      return securityMiddleware.enhanceResponse(response);
    } catch (error) {
      console.error('API Handler Error:', error);
      
      const errorResponse = NextResponse.json(
        { 
          error: 'INTERNAL_ERROR',
          message: 'Bir hata oluştu. Lütfen daha sonra tekrar deneyin.'
        },
        { status: 500 }
      );
      
      return securityMiddleware.enhanceResponse(errorResponse);
    }
  };
} 