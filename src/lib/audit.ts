import { PrismaClient } from '@prisma/client';
import { fixDatabaseUrl } from './db-utils';

export interface AuditLogData {
  userId?: string;
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'KVKK_CONSENT' | 'DATA_EXPORT' | 'DATA_DELETE' | string;
  entity: string; // 'patient', 'visit', 'user', etc.
  entityId?: string;
  ipAddress: string;
  userAgent?: string;
  endpoint?: string;
  method?: string;
  success: boolean;
  errorMessage?: string;
  metadata?: Record<string, any>;
}

class AuditService {
  private async createPrismaClient(): Promise<PrismaClient> {
    const databaseUrl = fixDatabaseUrl(process.env.DATABASE_URL);
    return new PrismaClient({
      datasources: {
        db: { url: databaseUrl }
      }
    });
  }

  /**
   * Sistem eylemlerini SystemLog tablosuna logla
   */
  async log(data: AuditLogData): Promise<void> {
    let prismaClient: PrismaClient | null = null;
    
    try {
      prismaClient = await this.createPrismaClient();
      
      await prismaClient.systemLog.create({
        data: {
          userId: data.userId || null,
          action: data.action,
          entity: data.entity,
          entityId: data.entityId || null,
          details: {
            endpoint: data.endpoint,
            method: data.method,
            success: data.success,
            errorMessage: data.errorMessage,
            metadata: data.metadata || {},
            timestamp: new Date().toISOString()
          },
          security: {
            ipAddress: data.ipAddress,
            userAgent: data.userAgent || 'unknown',
            location: null // Gelecekte IP geolocation eklenebilir
          }
        }
      });

      // Kritik işlemler için console log
      if (this.isCriticalAction(data.action)) {
        console.log(`🔒 KRİTİK İŞLEM: ${data.action} - ${data.entity} - User: ${data.userId} - IP: ${data.ipAddress}`);
      }

    } catch (error) {
      console.error('Audit log hatası:', error);
      // Audit log hatası sistemin çalışmasını durdurmamalı
    } finally {
      if (prismaClient) {
        await prismaClient.$disconnect();
      }
    }
  }

  /**
   * Kullanıcı giriş/çıkış kayıtları
   */
  async logLogin(userId: string, success: boolean, ipAddress: string, userAgent: string, errorMessage?: string): Promise<void> {
    await this.log({
      userId,
      action: success ? 'LOGIN' : 'LOGIN_FAILED',
      entity: 'user_session',
      entityId: userId,
      ipAddress,
      userAgent,
      success,
      errorMessage,
      metadata: {
        loginTime: new Date().toISOString()
      }
    });
  }

  async logLogout(userId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'LOGOUT',
      entity: 'user_session',
      entityId: userId,
      ipAddress,
      userAgent,
      success: true,
      metadata: {
        logoutTime: new Date().toISOString()
      }
    });
  }

  /**
   * Veri değişiklik kayıtları
   */
  async logDataChange(
    userId: string, 
    action: 'CREATE' | 'UPDATE' | 'DELETE', 
    entity: string, 
    entityId: string, 
    ipAddress: string,
    oldData?: any, 
    newData?: any,
    userAgent?: string
  ): Promise<void> {
    await this.log({
      userId,
      action,
      entity,
      entityId,
      ipAddress,
      userAgent,
      success: true,
      metadata: {
        oldData: oldData ? JSON.stringify(oldData) : null,
        newData: newData ? JSON.stringify(newData) : null,
        changeTime: new Date().toISOString()
      }
    });
  }

  /**
   * KVKK ilgili kayıtlar
   */
  async logKvkkConsent(userId: string, ipAddress: string, userAgent: string, consentData: Record<string, any>): Promise<void> {
    await this.log({
      userId,
      action: 'KVKK_CONSENT',
      entity: 'kvkk_consent',
      entityId: userId,
      ipAddress,
      userAgent,
      success: true,
      metadata: {
        consentData,
        consentTime: new Date().toISOString()
      }
    });
  }

  async logDataExport(userId: string, requestedUserId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'DATA_EXPORT',
      entity: 'user_data',
      entityId: requestedUserId,
      ipAddress,
      userAgent,
      success: true,
      metadata: {
        exportTime: new Date().toISOString(),
        requestedFor: requestedUserId
      }
    });
  }

  async logDataDeletion(userId: string, deletedUserId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'DATA_DELETE',
      entity: 'user_data',
      entityId: deletedUserId,
      ipAddress,
      userAgent,
      success: true,
      metadata: {
        deletionTime: new Date().toISOString(),
        deletedUser: deletedUserId
      }
    });
  }

  /**
   * Güvenlik olayları
   */
  async logSecurityEvent(userId: string, event: string, details: any, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: `SECURITY_${event.toUpperCase()}`,
      entity: 'security_event',
      entityId: userId,
      ipAddress,
      userAgent,
      success: false, // Güvenlik olayları genelde problem belirtir
      metadata: {
        securityEvent: event,
        eventDetails: details,
        eventTime: new Date().toISOString()
      }
    });
  }

  /**
   * Audit loglarını getir
   */
  async getLogs(filters: {
    userId?: string;
    action?: string;
    entity?: string;
    startDate?: Date;
    endDate?: Date;
  } = {}, pagination: {
    limit?: number;
    offset?: number;
  } = {}): Promise<any[]> {
    let prismaClient: PrismaClient | null = null;
    
    try {
      prismaClient = await this.createPrismaClient();
      
      const where: any = {};
      
      if (filters.userId) where.userId = filters.userId;
      if (filters.action) where.action = filters.action;
      if (filters.entity) where.entity = filters.entity;
      if (filters.startDate || filters.endDate) {
        where.timestamp = {};
        if (filters.startDate) where.timestamp.gte = filters.startDate;
        if (filters.endDate) where.timestamp.lte = filters.endDate;
      }

      return await prismaClient.systemLog.findMany({
        where,
        orderBy: { timestamp: 'desc' },
        take: pagination.limit || 50,
        skip: pagination.offset || 0
      });

    } catch (error) {
      console.error('Audit log fetch error:', error);
      return [];
    } finally {
      if (prismaClient) {
        await prismaClient.$disconnect();
      }
    }
  }

  /**
   * Belirli bir kullanıcının logları
   */
  async getUserLogs(userId: string, limit: number = 50): Promise<any[]> {
    return this.getLogs({ userId }, { limit });
  }

  /**
   * Güvenlik uyarıları
   */
  async getSecurityAlerts(timeframe: string = '24h'): Promise<any[]> {
    const timeframeMappings = {
      '1h': 1 * 60 * 60 * 1000,
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000
    };

    const ms = timeframeMappings[timeframe as keyof typeof timeframeMappings] || timeframeMappings['24h'];
    const startDate = new Date(Date.now() - ms);

    return this.getLogs({
      startDate,
      action: 'SECURITY_%' // Bu regex-like pattern'i Prisma'da farklı şekilde yapmak gerekebilir
    });
  }

  /**
   * Şüpheli aktivite tespiti
   */
  async detectSuspiciousActivity(userId: string, ipAddress: string): Promise<{
    isSuspicious: boolean;
    reasons: string[];
  }> {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    const recentLogs = await this.getLogs({
      userId,
      startDate: oneHourAgo
    });

    const reasons: string[] = [];
    let isSuspicious = false;

    // Çok fazla başarısız giriş
    const failedLogins = recentLogs.filter(log => 
      log.action === 'LOGIN_FAILED'
    ).length;

    if (failedLogins > 5) {
      reasons.push('Çok fazla başarısız giriş denemesi');
      isSuspicious = true;
    }

    // Farklı IP'lerden erişim
    const uniqueIPs = new Set(recentLogs.map(log => 
      (log.security as any)?.ipAddress
    ).filter(ip => ip));
    
    if (uniqueIPs.size > 3) {
      reasons.push('Farklı IP adreslerinden erişim');
      isSuspicious = true;
    }

    // Anormal veri erişimi
    const dataAccess = recentLogs.filter(log => log.action === 'READ').length;
    if (dataAccess > 100) {
      reasons.push('Anormal veri erişimi');
      isSuspicious = true;
    }

    return { isSuspicious, reasons };
  }

  /**
   * KVKK raporu
   */
  async generateKvkkReport(startDate: Date, endDate: Date): Promise<{
    totalRequests: number;
    dataExports: number;
    dataDeletions: number;
    consentChanges: number;
  }> {
    const logs = await this.getLogs({
      startDate,
      endDate
    });

    const kvkkLogs = logs.filter(log => 
      ['DATA_EXPORT', 'DATA_DELETE', 'KVKK_CONSENT'].includes(log.action)
    );

    return {
      totalRequests: kvkkLogs.length,
      dataExports: kvkkLogs.filter(log => log.action === 'DATA_EXPORT').length,
      dataDeletions: kvkkLogs.filter(log => log.action === 'DATA_DELETE').length,
      consentChanges: kvkkLogs.filter(log => log.action === 'KVKK_CONSENT').length
    };
  }

  /**
   * Kritik işlem kontrolü
   */
  private isCriticalAction(action: string): boolean {
    const criticalActions = [
      'DATA_DELETE', 
      'DATA_EXPORT', 
      'KVKK_CONSENT',
      'LOGIN_FAILED',
      'SECURITY_BREACH'
    ];
    return criticalActions.includes(action) || action.startsWith('SECURITY_');
  }
}

export const auditService = new AuditService(); 