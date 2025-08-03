import { NextRequest } from 'next/server';
import { prisma } from './prisma';

interface SecurityEvent {
  type: 'LOGIN' | 'LOGOUT' | 'FAILED_LOGIN' | 'PASSWORD_CHANGE' | 'DATA_ACCESS' | 'DATA_MODIFY' | 'SUSPICIOUS_ACTIVITY' | 'SYSTEM_ERROR';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  userId?: string;
  userEmail?: string;
  ipAddress: string;
  userAgent: string;
  endpoint: string;
  description: string;
  metadata?: Record<string, any>;
  timestamp: Date;
}

interface KVKVAuditEvent {
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'EXPORT' | 'CONSENT_GIVEN' | 'CONSENT_WITHDRAWN';
  dataType: 'PERSONAL_DATA' | 'HEALTH_DATA' | 'FINANCIAL_DATA' | 'CONTACT_DATA';
  userId?: string;
  targetUserId?: string; // Verisi işlenen kişi
  dataFields: string[];
  legalBasis: 'CONSENT' | 'CONTRACT' | 'LEGAL_OBLIGATION' | 'VITAL_INTERESTS' | 'PUBLIC_TASK' | 'LEGITIMATE_INTERESTS';
  purpose: string;
  retention?: Date; // Veri saklama süresi
  ipAddress: string;
  userAgent: string;
  timestamp: Date;
}

interface ThreatDetectionRule {
  id: string;
  name: string;
  pattern: RegExp | ((req: NextRequest, event: SecurityEvent) => boolean);
  severity: SecurityEvent['severity'];
  description: string;
  enabled: boolean;
  alertThreshold: number;
  timeWindow: number; // ms
}

class SecurityMonitoringService {
  private securityEvents: SecurityEvent[] = [];
  private kvkvAuditLog: KVKVAuditEvent[] = [];
  private alertQueue: SecurityEvent[] = [];
  private threatRules: ThreatDetectionRule[] = [];
  
  constructor() {
    this.initializeThreatRules();
    
    // Her 10 dakikada bir log'ları veritabanına kaydet
    setInterval(() => {
      this.flushLogsToDatabase();
    }, 10 * 60 * 1000);

    // Her dakika threat detection çalıştır
    setInterval(() => {
      this.runThreatDetection();
    }, 60 * 1000);
  }

  /**
   * Tehdit tespit kurallarını başlat
   */
  private initializeThreatRules(): void {
    this.threatRules = [
      {
        id: 'multiple_failed_logins',
        name: 'Çoklu Başarısız Giriş',
        pattern: (req, event) => event.type === 'FAILED_LOGIN',
        severity: 'HIGH',
        description: 'Kısa sürede çok fazla başarısız giriş denemesi',
        enabled: true,
        alertThreshold: 5,
        timeWindow: 15 * 60 * 1000 // 15 dakika
      },
      {
        id: 'suspicious_data_access',
        name: 'Şüpheli Veri Erişimi',
        pattern: (req, event) => event.type === 'DATA_ACCESS' && event.metadata?.recordCount > 100,
        severity: 'MEDIUM',
        description: 'Çok fazla kayda tek seferde erişim',
        enabled: true,
        alertThreshold: 1,
        timeWindow: 5 * 60 * 1000 // 5 dakika
      },
      {
        id: 'admin_after_hours',
        name: 'Mesai Dışı Admin Erişimi',
        pattern: (req, event) => {
          const hour = new Date().getHours();
          return event.metadata?.userRole === 'ADMIN' && (hour < 8 || hour > 18);
        },
        severity: 'MEDIUM',
        description: 'Mesai saatleri dışında admin erişimi',
        enabled: true,
        alertThreshold: 1,
        timeWindow: 60 * 60 * 1000 // 1 saat
      },
      {
        id: 'rapid_password_changes',
        name: 'Hızlı Parola Değişiklikleri',
        pattern: (req, event) => event.type === 'PASSWORD_CHANGE',
        severity: 'MEDIUM',
        description: 'Kısa sürede çoklu parola değişikliği',
        enabled: true,
        alertThreshold: 3,
        timeWindow: 60 * 60 * 1000 // 1 saat
      },
      {
        id: 'bulk_data_export',
        name: 'Toplu Veri İhracı',
        pattern: (req, event) => event.type === 'DATA_ACCESS' && event.metadata?.action === 'EXPORT',
        severity: 'HIGH',
        description: 'Büyük miktarda veri ihracı',
        enabled: true,
        alertThreshold: 1,
        timeWindow: 60 * 60 * 1000 // 1 saat
      }
    ];
  }

  /**
   * Güvenlik olayı kaydet
   */
  logSecurityEvent(event: Omit<SecurityEvent, 'timestamp'>): void {
    const fullEvent: SecurityEvent = {
      ...event,
      timestamp: new Date()
    };

    this.securityEvents.push(fullEvent);

    // Kritik olaylar için anında alarm
    if (event.severity === 'CRITICAL') {
      this.alertQueue.push(fullEvent);
      this.sendImmediateAlert(fullEvent);
    }

    console.log(`Security Event [${event.severity}]: ${event.description}`, {
      type: event.type,
      userId: event.userId,
      ipAddress: event.ipAddress,
      endpoint: event.endpoint
    });
  }

  /**
   * KVKV audit olayı kaydet
   */
  logKVKVAuditEvent(event: Omit<KVKVAuditEvent, 'timestamp'>): void {
    const fullEvent: KVKVAuditEvent = {
      ...event,
      timestamp: new Date()
    };

    this.kvkvAuditLog.push(fullEvent);

    console.log(`KVKV Audit [${event.action}]: ${event.dataType}`, {
      userId: event.userId,
      targetUserId: event.targetUserId,
      dataFields: event.dataFields,
      purpose: event.purpose
    });
  }

  /**
   * HTTP Request'ten güvenlik olayı oluştur
   */
  createSecurityEventFromRequest(
    type: SecurityEvent['type'],
    severity: SecurityEvent['severity'],
    description: string,
    req: NextRequest,
    userId?: string,
    userEmail?: string,
    metadata?: Record<string, any>
  ): void {
    this.logSecurityEvent({
      type,
      severity,
      userId,
      userEmail,
      ipAddress: this.getClientIP(req),
      userAgent: req.headers.get('user-agent') || 'unknown',
      endpoint: req.nextUrl.pathname,
      description,
      metadata
    });
  }

  /**
   * Başarısız giriş denemesi kaydet
   */
  logFailedLogin(email: string, req: NextRequest, reason: string): void {
    this.createSecurityEventFromRequest(
      'FAILED_LOGIN',
      'MEDIUM',
      `Başarısız giriş denemesi: ${reason}`,
      req,
      undefined,
      email,
      { reason, email }
    );
  }

  /**
   * Başarılı giriş kaydet
   */
  logSuccessfulLogin(userId: string, email: string, req: NextRequest): void {
    this.createSecurityEventFromRequest(
      'LOGIN',
      'LOW',
      'Başarılı giriş',
      req,
      userId,
      email
    );
  }

  /**
   * Çıkış kaydet
   */
  logLogout(userId: string, email: string, req: NextRequest): void {
    this.createSecurityEventFromRequest(
      'LOGOUT',
      'LOW',
      'Kullanıcı çıkışı',
      req,
      userId,
      email
    );
  }

  /**
   * Veri erişimi kaydet (KVKV)
   */
  logDataAccess(
    action: KVKVAuditEvent['action'],
    dataType: KVKVAuditEvent['dataType'],
    dataFields: string[],
    purpose: string,
    req: NextRequest,
    userId?: string,
    targetUserId?: string,
    legalBasis: KVKVAuditEvent['legalBasis'] = 'CONSENT'
  ): void {
    this.logKVKVAuditEvent({
      action,
      dataType,
      userId,
      targetUserId,
      dataFields,
      legalBasis,
      purpose,
      ipAddress: this.getClientIP(req),
      userAgent: req.headers.get('user-agent') || 'unknown'
    });

    // Güvenlik event'i de kaydet
    this.createSecurityEventFromRequest(
      'DATA_ACCESS',
      action === 'EXPORT' ? 'HIGH' : 'LOW',
      `Veri ${action}: ${dataType}`,
      req,
      userId,
      undefined,
      { action, dataType, dataFields, targetUserId, recordCount: dataFields.length }
    );
  }

  /**
   * Şüpheli aktivite kaydet
   */
  logSuspiciousActivity(description: string, req: NextRequest, metadata?: Record<string, any>): void {
    this.createSecurityEventFromRequest(
      'SUSPICIOUS_ACTIVITY',
      'HIGH',
      description,
      req,
      undefined,
      undefined,
      metadata
    );
  }

  /**
   * Sistem hatası kaydet
   */
  logSystemError(error: Error, req: NextRequest, userId?: string): void {
    this.createSecurityEventFromRequest(
      'SYSTEM_ERROR',
      'MEDIUM',
      `Sistem hatası: ${error.message}`,
      req,
      userId,
      undefined,
      { 
        error: error.message,
        stack: error.stack,
        name: error.name
      }
    );
  }

  /**
   * Tehdit tespit sistemi
   */
  private runThreatDetection(): void {
    const now = Date.now();

    this.threatRules.forEach(rule => {
      if (!rule.enabled) return;

      const relevantEvents = this.securityEvents.filter(event => {
        return (now - event.timestamp.getTime()) <= rule.timeWindow;
      });

      let matchingEvents = 0;

      relevantEvents.forEach(event => {
        const matches = typeof rule.pattern === 'function' 
          ? rule.pattern({} as NextRequest, event)
          : rule.pattern.test(event.description);

        if (matches) {
          matchingEvents++;
        }
      });

      if (matchingEvents >= rule.alertThreshold) {
        this.triggerThreatAlert(rule, matchingEvents, relevantEvents);
      }
    });
  }

  /**
   * Tehdit alarmı tetikle
   */
  private triggerThreatAlert(rule: ThreatDetectionRule, count: number, events: SecurityEvent[]): void {
    const alertEvent: SecurityEvent = {
      type: 'SUSPICIOUS_ACTIVITY',
      severity: rule.severity,
      ipAddress: events[0]?.ipAddress || 'unknown',
      userAgent: events[0]?.userAgent || 'unknown',
      endpoint: 'THREAT_DETECTION',
      description: `Tehdit tespit edildi: ${rule.name} (${count} olay)`,
      metadata: {
        ruleId: rule.id,
        ruleName: rule.name,
        eventCount: count,
        timeWindow: rule.timeWindow,
        events: events.slice(0, 5) // İlk 5 event'i ekle
      },
      timestamp: new Date()
    };

    this.alertQueue.push(alertEvent);
    this.sendImmediateAlert(alertEvent);
  }

  /**
   * Anında alarm gönder
   */
  private async sendImmediateAlert(event: SecurityEvent): Promise<void> {
    // Email, Slack, SMS vb. alarm kanalları
    console.error('🚨 GÜVENLIK ALARMI', {
      severity: event.severity,
      type: event.type,
      description: event.description,
      metadata: event.metadata
    });

    // TODO: Gerçek alarm sistemi entegrasyonu
    // - Email gönderimi
    // - Slack webhook
    // - SMS gönderimi
    // - Push notification
  }

  /**
   * Log'ları veritabanına kaydet
   */
  private async flushLogsToDatabase(): Promise<void> {
    try {
      if (this.securityEvents.length === 0 && this.kvkvAuditLog.length === 0) {
        return;
      }

      // SystemLog tablosuna kaydet
      const logEntries = [
        ...this.securityEvents.map(event => ({
          action: event.type,
          entity: 'SECURITY',
          entityId: event.userId || null,
          userId: event.userId || null,
          details: {
            type: event.type,
            severity: event.severity,
            description: event.description,
            endpoint: event.endpoint,
            metadata: event.metadata || {}
          },
          security: {
            ipAddress: event.ipAddress,
            userAgent: event.userAgent,
            timestamp: event.timestamp
          }
        })),
        ...this.kvkvAuditLog.map(event => ({
          action: `KVKV_${event.action}`,
          entity: 'KVKV_AUDIT',
          entityId: event.targetUserId || event.userId || null,
          userId: event.userId || null,
          details: {
            action: event.action,
            dataType: event.dataType,
            dataFields: event.dataFields,
            legalBasis: event.legalBasis,
            purpose: event.purpose,
            retention: event.retention
          },
          security: {
            ipAddress: event.ipAddress,
            userAgent: event.userAgent,
            timestamp: event.timestamp
          }
        }))
      ];

      await prisma.systemLog.createMany({
        data: logEntries
      });

      // Log arrays'ini temizle
      this.securityEvents = [];
      this.kvkvAuditLog = [];

      console.log(`${logEntries.length} log kaydı veritabanına yazıldı`);
      
    } catch (error) {
      console.error('Log veritabanına yazılırken hata:', error);
    }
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
   * Güvenlik raporu oluştur
   */
  async generateSecurityReport(startDate: Date, endDate: Date): Promise<{
    summary: {
      totalEvents: number;
      criticalEvents: number;
      highSeverityEvents: number;
      failedLogins: number;
      successfulLogins: number;
      dataAccessEvents: number;
    };
    topThreats: Array<{
      type: string;
      count: number;
      severity: string;
    }>;
    userActivity: Array<{
      userId: string;
      eventCount: number;
      lastActivity: Date;
    }>;
    kvkvCompliance: {
      dataAccessCount: number;
      consentEvents: number;
      dataExports: number;
    };
  }> {
    // Veritabanından log'ları çek
    const logs = await prisma.systemLog.findMany({
      where: {
        timestamp: {
          gte: startDate,
          lte: endDate
        }
      }
    });

    // Analiz et ve rapor oluştur
    const summary = {
      totalEvents: logs.length,
      criticalEvents: logs.filter(log => (log.details as any)?.severity === 'CRITICAL').length,
      highSeverityEvents: logs.filter(log => (log.details as any)?.severity === 'HIGH').length,
      failedLogins: logs.filter(log => log.action === 'FAILED_LOGIN').length,
      successfulLogins: logs.filter(log => log.action === 'LOGIN').length,
      dataAccessEvents: logs.filter(log => log.action === 'DATA_ACCESS').length
    };

    // Top threats
    const threatCounts = new Map<string, number>();
    logs.forEach(log => {
      const type = log.action;
      threatCounts.set(type, (threatCounts.get(type) || 0) + 1);
    });

    const topThreats = Array.from(threatCounts.entries())
      .map(([type, count]) => ({
        type,
        count,
        severity: 'MEDIUM' // Basit severity
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // User activity
    const userCounts = new Map<string, { count: number; lastActivity: Date }>();
    logs.forEach(log => {
      if (log.userId) {
        const existing = userCounts.get(log.userId);
        userCounts.set(log.userId, {
          count: (existing?.count || 0) + 1,
          lastActivity: existing ? 
            (log.timestamp > existing.lastActivity ? log.timestamp : existing.lastActivity) : 
            log.timestamp
        });
      }
    });

    const userActivity = Array.from(userCounts.entries())
      .map(([userId, data]) => ({
        userId,
        eventCount: data.count,
        lastActivity: data.lastActivity
      }))
      .sort((a, b) => b.eventCount - a.eventCount)
      .slice(0, 20);

    // KVKV compliance
    const kvkvCompliance = {
      dataAccessCount: logs.filter(log => log.action.includes('KVKV')).length,
      consentEvents: logs.filter(log => log.action.includes('CONSENT')).length,
      dataExports: logs.filter(log => log.action === 'KVKV_EXPORT').length
    };

    return {
      summary,
      topThreats,
      userActivity,
      kvkvCompliance
    };
  }

  /**
   * Anlık güvenlik durumu
   */
  getSecurityStatus(): {
    activeAlerts: number;
    recentEvents: SecurityEvent[];
    systemHealth: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  } {
    const recentEvents = this.securityEvents
      .filter(event => Date.now() - event.timestamp.getTime() < 60 * 60 * 1000) // Son 1 saat
      .slice(-10);

    let systemHealth: 'HEALTHY' | 'WARNING' | 'CRITICAL' = 'HEALTHY';
    
    const criticalCount = recentEvents.filter(e => e.severity === 'CRITICAL').length;
    const highCount = recentEvents.filter(e => e.severity === 'HIGH').length;

    if (criticalCount > 0) {
      systemHealth = 'CRITICAL';
    } else if (highCount > 2) {
      systemHealth = 'WARNING';
    }

    return {
      activeAlerts: this.alertQueue.length,
      recentEvents,
      systemHealth
    };
  }
}

export const securityMonitor = new SecurityMonitoringService(); 