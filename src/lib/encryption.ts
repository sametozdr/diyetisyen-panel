import CryptoJS from 'crypto-js';

class EncryptionService {
  private readonly key: string;

  constructor() {
    if (!process.env.ENCRYPTION_KEY || process.env.ENCRYPTION_KEY.length < 32) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('GÜVENLIK HATASI: Production ortamında güçlü ENCRYPTION_KEY (en az 32 karakter) tanımlanmalıdır!');
      }
      console.warn('⚠️  UYARI: Varsayılan şifreleme anahtarı kullanılıyor! Üretimde mutlaka değiştirin.');
    }
    
    this.key = process.env.ENCRYPTION_KEY || this.generateSecureKey();
    
    if (this.key === 'default-key-change-in-production' || this.key.length < 32) {
      console.warn('⚠️  UYARI: Varsayılan şifreleme anahtarı kullanılıyor! Üretimde mutlaka değiştirin.');
    }
  }

  /**
   * Güvenli encryption key üretir (development için)
   */
  private generateSecureKey(): string {
    const crypto = require('crypto');
    return crypto.randomBytes(64).toString('hex');
  }

  /**
   * Hassas veriyi şifreler (KVKK kapsamında)
   */
  encrypt(text: string): string {
    try {
      const encrypted = CryptoJS.AES.encrypt(text, this.key).toString();
      return encrypted;
    } catch (error) {
      console.error('Şifreleme hatası:', error);
      throw new Error('Veri şifrelenirken hata oluştu');
    }
  }

  /**
   * Şifrelenmiş veriyi çözer
   */
  decrypt(encryptedText: string): string {
    try {
      const decrypted = CryptoJS.AES.decrypt(encryptedText, this.key);
      return decrypted.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Şifre çözme hatası:', error);
      throw new Error('Veri çözülürken hata oluştu');
    }
  }

  /**
   * Hassas veri alanlarını şifreler
   */
  encryptSensitiveData(data: Record<string, any>): Record<string, any> {
    const sensitiveFields = [
      'firstName', 'lastName', 'phone', 'address', 
      'medicalConditions', 'allergies', 'medications',
      'notes', 'recommendations'
    ];

    const encrypted = { ...data };
    
    for (const field of sensitiveFields) {
      if (encrypted[field] && typeof encrypted[field] === 'string') {
        encrypted[field] = this.encrypt(encrypted[field]);
      }
    }

    return encrypted;
  }

  /**
   * Şifrelenmiş hassas veriyi çözer
   */
  decryptSensitiveData(data: Record<string, any>): Record<string, any> {
    const sensitiveFields = [
      'firstName', 'lastName', 'phone', 'address',
      'medicalConditions', 'allergies', 'medications',
      'notes', 'recommendations'
    ];

    const decrypted = { ...data };
    
    for (const field of sensitiveFields) {
      if (decrypted[field] && typeof decrypted[field] === 'string') {
        try {
          decrypted[field] = this.decrypt(decrypted[field]);
        } catch (error) {
          console.error(`${field} alanı çözülürken hata:`, error);
          // Hatalı veri durumunda orijinal değeri koru
        }
      }
    }

    return decrypted;
  }

  /**
   * Hash oluşturur (parolalar için)
   */
  hash(text: string): string {
    return CryptoJS.SHA256(text).toString();
  }

  /**
   * Rastgele token üretir
   */
  generateToken(length: number = 32): string {
    return CryptoJS.lib.WordArray.random(length).toString();
  }
}

export const encryptionService = new EncryptionService(); 