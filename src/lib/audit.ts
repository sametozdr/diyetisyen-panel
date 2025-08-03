import { prisma } from './prisma';

export interface AuditLogData {
  userId?: string;
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'KVKK_CONSENT' | 'DATA_EXPORT' | 'DATA_DELETE';
  resource: string;
  resourceId?: string;
  ipAddress: string;
  userAgent?: string;
  endpoint?: string;
  method?: string;
  success: boolean;
  errorMessage?: string;
  additionalData?: Record<string, any>;
}

class AuditService {
  /**
   * Audit log kaydı oluşturur (KVKK uyumluluk)
   */
  async log(data: AuditLogData): Promise<void> {
    try {
      await prisma.auditLog.create({
        data: {
          userId: data.userId,
          action: data.action,
          resource: data.resource,
          resourceId: data.resourceId,
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          endpoint: data.endpoint,
          method: data.method,
          success: data.success,
          errorMessage: data.errorMessage,
        }
      });

      // Kritik işlemler için ek loglama
      if (this.isCriticalAction(data.action)) {
        console.log(`🔒 KRİTİK İŞLEM: ${data.action} - ${data.resource} - User: ${data.userId} - IP: ${data.ipAddress}`);
      }
    } catch (error) {
      console.error('Audit log hatası:', error);
      // Audit log hatası sistemin çalışmasını durdurmamalı
    }
  }

  /**
   * Kullanıcı giriş kaydı
   */
  async logLogin(userId: string, ipAddress: string, userAgent: string, success: boolean, errorMessage?: string): Promise<void> {
    await this.log({
      userId,
      action: 'LOGIN',
      resource: 'user_session',
      ipAddress,
      userAgent,
      success,
      errorMessage
    });
  }

  /**
   * Kullanıcı çıkış kaydı
   */
  async logLogout(userId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'LOGOUT',
      resource: 'user_session',
      ipAddress,
      userAgent,
      success: true
    });
  }

  /**
   * KVKK onay kaydı
   */
  async logKvkkConsent(userId: string, ipAddress: string, userAgent: string, consentData: Record<string, any>): Promise<void> {
    await this.log({
      userId,
      action: 'KVKK_CONSENT',
      resource: 'kvkk_consent',
      resourceId: userId,
      ipAddress,
      userAgent,
      success: true,
      additionalData: consentData
    });
  }

  /**
   * Veri erişim kaydı
   */
  async logDataAccess(userId: string, resource: string, resourceId: string, ipAddress: string, method: string = 'READ'): Promise<void> {
    await this.log({
      userId,
      action: 'READ',
      resource,
      resourceId,
      ipAddress,
      method,
      success: true
    });
  }

  /**
   * Veri değişiklik kaydı
   */
  async logDataModification(
    userId: string, 
    action: 'CREATE' | 'UPDATE' | 'DELETE', 
    resource: string, 
    resourceId: string, 
    ipAddress: string,
    success: boolean = true,
    errorMessage?: string
  ): Promise<void> {
    await this.log({
      userId,
      action,
      resource,
      resourceId,
      ipAddress,
      success,
      errorMessage
    });
  }

  /**
   * Veri dışa aktarım kaydı (KVKK veri taşınabilirlik hakkı)
   */
  async logDataExport(userId: string, requestedUserId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'DATA_EXPORT',
      resource: 'user_data',
      resourceId: requestedUserId,
      ipAddress,
      userAgent,
      success: true
    });
  }

  /**
   * Veri silme kaydı (KVKK unutulma hakkı)
   */
  async logDataDeletion(userId: string, deletedUserId: string, ipAddress: string, userAgent: string): Promise<void> {
    await this.log({
      userId,
      action: 'DATA_DELETE',
      resource: 'user_data',
      resourceId: deletedUserId,
      ipAddress,
      userAgent,
      success: true
    });
  }

  /**
   * Kullanıcının audit loglarını getirir
   */
  async getUserAuditLogs(userId: string, limit: number = 50): Promise<any[]> {
    return prisma.auditLog.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: limit,
      select: {
        id: true,
        action: true,
        resource: true,
        timestamp: true,
        success: true,
        ipAddress: true
      }
    });
  }

  /**
   * Kritik işlem kontrolü
   */
  private isCriticalAction(action: string): boolean {
    const criticalActions = [
      'DATA_DELETE', 
      'DATA_EXPORT', 
      'KVKK_CONSENT',
      'LOGIN'
    ];
    return criticalActions.includes(action);
  }

  /**
   * Şüpheli aktivite tespiti
   */
  async detectSuspiciousActivity(userId: string, ipAddress: string): Promise<{
    isSuspicious: boolean;
    reasons: string[];
  }> {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

    // Son 1 saatteki aktiviteleri kontrol et
    const recentLogs = await prisma.auditLog.findMany({
      where: {
        userId,
        timestamp: {
          gte: oneHourAgo
        }
      }
    });

    const reasons: string[] = [];
    let isSuspicious = false;

    // Çok fazla başarısız giriş denemesi
    const failedLogins = recentLogs.filter(log => 
      log.action === 'LOGIN' && !log.success
    ).length;

    if (failedLogins > 5) {
      reasons.push('Çok fazla başarısız giriş denemesi');
      isSuspicious = true;
    }

    // Farklı IP adreslerinden erişim
    const uniqueIPs = new Set(recentLogs.map(log => log.ipAddress));
    if (uniqueIPs.size > 3) {
      reasons.push('Farklı IP adreslerinden erişim');
      isSuspicious = true;
    }

    // Çok fazla veri erişimi
    const dataAccess = recentLogs.filter(log => log.action === 'READ').length;
    if (dataAccess > 100) {
      reasons.push('Anormal veri erişimi');
      isSuspicious = true;
    }

    return { isSuspicious, reasons };
  }

  /**
   * KVKK raporu oluşturur
   */
  async generateKvkkReport(startDate: Date, endDate: Date): Promise<{
    totalRequests: number;
    dataExports: number;
    dataDeletions: number;
    consentChanges: number;
  }> {
    const logs = await prisma.auditLog.findMany({
      where: {
        timestamp: {
          gte: startDate,
          lte: endDate
        },
        action: {
          in: ['DATA_EXPORT', 'DATA_DELETE', 'KVKK_CONSENT']
        }
      }
    });

    return {
      totalRequests: logs.length,
      dataExports: logs.filter(log => log.action === 'DATA_EXPORT').length,
      dataDeletions: logs.filter(log => log.action === 'DATA_DELETE').length,
      consentChanges: logs.filter(log => log.action === 'KVKK_CONSENT').length
    };
  }
}

export const auditService = new AuditService(); 