# Diyetisyen Panel - KVKK Uyumlu Yönetim Sistemi

KVKK uyumlu, güvenli ve kullanıcı dostu diyetisyen-hasta yönetim sistemi.

## 🔒 Güvenlik Özellikleri

- **KVKK Uyumluluk**: 6698 sayılı kanuna tam uyum
- **Veri Şifreleme**: AES-256 ile hassas veri koruması
- **Audit Trail**: Tüm işlemlerin detaylı kayıt altına alınması
- **Güvenli Kimlik Doğrulama**: JWT tabanlı auth sistemi
- **Rol Tabanlı Erişim**: Diyetisyen, Hasta ve Admin rolleri

## 🚀 Kurulum

### Gereksinimler

- Node.js 18 veya üzeri
- MongoDB (local veya MongoDB Atlas)
- npm veya yarn

### Adımlar

1. **Projeyi klonlayın**
   ```bash
   git clone <repository-url>
   cd diyetisyen-panel
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   npm install
   ```

3. **Environment dosyasını oluşturun**
   ```bash
   cp .env.example .env
   ```

4. **Environment değişkenlerini düzenleyin**
   ```env
   # MongoDB
   DATABASE_URL="mongodb://localhost:27017/diyetisyen_panel"
   
   # JWT Secrets (ÜRETİMDE MUTLAKA DEĞİŞTİRİN!)
   JWT_SECRET="your-super-secret-jwt-key-32-chars-long"
   JWT_REFRESH_SECRET="your-refresh-secret-key-32-chars-long"
   
   # Encryption Key (32 karakter)
   ENCRYPTION_KEY="your-encryption-key-exactly-32-chars"
   ```

5. **Prisma client oluşturun**
   ```bash
   npx prisma generate
   ```

6. **Geliştirme sunucusunu başlatın**
   ```bash
   npm run dev
   ```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## 📁 Proje Yapısı

```
src/
├── app/                 # Next.js App Router
│   ├── auth/           # Kimlik doğrulama sayfaları
│   ├── dashboard/      # Dashboard sayfaları
│   └── api/            # API endpoints
├── components/         # React bileşenleri
├── lib/               # Utility fonksiyonları
│   ├── auth.ts        # Kimlik doğrulama
│   ├── encryption.ts  # Veri şifreleme
│   └── audit.ts       # Audit logging
└── types/             # TypeScript tip tanımları
```

## 🔐 KVKK Uyumluluk

Bu sistem aşağıdaki KVKK gereksinimlerini karşılar:

- **Veri Minimizasyonu**: Sadece gerekli veriler toplanır
- **Şifreleme**: Tüm hassas veriler şifrelenir
- **Erişim Kontrolü**: Rol tabanlı erişim sistemi
- **Audit Trail**: Tüm veri işlemleri kayıt altına alınır
- **Veri Taşınabilirlik**: Kullanıcı verilerini dışa aktarma
- **Unutulma Hakkı**: Veri silme işlemleri

## 📊 Veritabanı

MongoDB kullanılarak tasarlanmıştır. Ana collections:

- `users` - Kullanıcı hesapları
- `kvkk_consents` - KVKK onayları
- `dietitian_profiles` - Diyetisyen profilleri
- `patient_profiles` - Hasta profilleri
- `consultations` - Konsültasyon kayıtları
- `diet_plans` - Diyet planları
- `audit_logs` - Sistem kayıtları

## 🛡️ Güvenlik Politikaları

- Parolalar bcrypt ile hashlenir
- JWT token'lar 15 dakika geçerlidir
- Hassas veriler AES-256 ile şifrelenir
- Rate limiting aktiftir
- HTTPS zorunludur (production)

## 🔧 Geliştirme

```bash
# Geliştirme sunucusu
npm run dev

# Build
npm run build

# Tip kontrolü
npm run type-check

# Linting
npm run lint
```

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

**⚠️ Önemli**: Bu sistem hassas sağlık verileri içerdiğinden, production ortamında mutlaka güvenlik en iyi uygulamalarını takip edin ve professional güvenlik denetimi yaptırın. "# diyetisyen-panel" 
"# diyetisyen-panel" 
"# diyetisyen-panel" 
