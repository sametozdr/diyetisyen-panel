import React from 'react';
import { Cigarette, Moon, Coffee, Clock, Users, Home, Briefcase, Zap, Heart, Utensils, Car, Wifi, Sun, Cloud } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const LifestyleSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const smokingStatuses = [
    'Hiç sigara içmedim',
    'Eski sigara içicisi (1+ yıl önce bıraktı)',
    'Ara sıra içiyorum (ayda 1-2 kez)',
    'Günde 1-5 adet',
    'Günde 6-10 adet',
    'Günde 11-20 adet',
    'Günde 20+ adet',
    'Nargile kullanıyorum',
    'Elektronik sigara kullanıyorum'
  ];

  const sleepQualities = [
    'Çok kötü (5 saatten az, sık uyanma)',
    'Kötü (5-6 saat, kalitesiz uyku)',
    'Orta (6-7 saat, bazen uyanma)',
    'İyi (7-8 saat, derin uyku)',
    'Çok iyi (8+ saat, kesintisiz uyku)'
  ];

  const stressLevels = [
    'Çok düşük (Rahat ve sakin)',
    'Düşük (Ara sıra stres)',
    'Orta (Günlük stresler)',
    'Yüksek (Sürekli stres)',
    'Çok yüksek (Kronik stres)'
  ];

  const workSchedules = [
    'Sabah (06:00-14:00)',
    'Gündüz (08:00-17:00)',
    'Akşam (14:00-22:00)',
    'Gece (22:00-06:00)',
    'Vardiyalı (Değişken saatler)',
    'Esnek (Kendi belirlediğim saatler)',
    'Evden çalışma',
    'Yarı zamanlı',
    'Öğrenci',
    'İşsiz',
    'Emekli'
  ];

  const occupationalActivities = [
    'Masa başı (Bilgisayar, Ofis)',
    'Ayakta (Öğretmen, Satış)',
    'Yürüyerek (Hemşire, Güvenlik)',
    'Fiziksel (İnşaat, Temizlik)',
    'Çok fiziksel (Sporcu, İşçi)',
    'Araç kullanımı (Şoför)',
    'Seyahat eden (Satış temsilcisi)',
    'Ev hanımı',
    'Diğer'
  ];

  const socialSupportLevels = [
    'Çok güçlü (Aile ve arkadaş desteği var)',
    'Güçlü (Aile desteği var)',
    'Orta (Sınırlı destek)',
    'Zayıf (Minimal destek)',
    'Yok (Hiç destek yok)'
  ];

  const eatingBehaviors = [
    'Düzenli öğün saatleri',
    'Düzensiz öğün saatleri',
    'Öğün atlama (Kahvaltı)',
    'Öğün atlama (Öğle)',
    'Öğün atlama (Akşam)',
    'Gece yemek yeme',
    'Hızlı yemek yeme',
    'Yavaş yemek yeme',
    'Duygusal yeme',
    'Stres yeme',
    'Can sıkıntısı yeme',
    'Sosyal yeme',
    'Televizyon karşısında yeme',
    'Telefon kullanırken yeme'
  ];

  const environmentalFactors = [
    'Şehir merkezi (Yoğun trafik)',
    'Şehir dışı (Sakin mahalle)',
    'Kırsal alan',
    'Deniz kenarı',
    'Dağlık bölge',
    'Yüksek rakım',
    'Endüstriyel bölge',
    'Yeşil alan yakını',
    'Spor salonu yakını',
    'Market yakını',
    'Restoran yakını'
  ];

  const dailyRoutines = [
    'Sabah erken kalkma (06:00-07:00)',
    'Normal kalkma (07:00-08:00)',
    'Geç kalkma (08:00+)',
    'Kahvaltı yapma',
    'Kahvaltı atlama',
    'Öğle yemeği evde',
    'Öğle yemeği dışarıda',
    'Akşam yemeği evde',
    'Akşam yemeği dışarıda',
    'Geç yatma (23:00+)',
    'Erken yatma (22:00-)'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Sigara ve Uyku */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 p-8 rounded-2xl border-2 border-red-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Cigarette className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  Sigara Kullanımı
                </h3>
                <p className="text-red-600 text-sm">Sigara ve tütün ürünleri kullanımı</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <label className="block text-sm font-semibold text-red-700 mb-3">🚬 Sigara Durumu</label>
                <select
                  value={formData.smokingStatus || ''}
                  onChange={(e) => handleInputChange('smokingStatus', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-red-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {smokingStatuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
                <label className="block text-sm font-semibold text-red-700 mb-3">📅 Bırakma Tarihi</label>
                <input
                  type="date"
                  value={formData.smokingStatus || ''}
                  onChange={(e) => handleInputChange('smokingStatus', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-red-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-lg font-medium"
                  placeholder="Sigara bırakma tarihi (varsa)"
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-violet-50 p-8 rounded-2xl border-2 border-indigo-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Uyku Düzeni
                </h3>
                <p className="text-indigo-600 text-sm">Uyku süresi ve kalitesi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
                <label className="block text-sm font-semibold text-indigo-700 mb-3">😴 Uyku Süresi (saat)</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.sleepHours || ''}
                  onChange={(e) => handleInputChange('sleepHours', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
                  placeholder="Örn: 7.5"
                />
                <p className="text-xs text-indigo-600 mt-2">
                  💡 İdeal: 7-9 saat/gün
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
                <label className="block text-sm font-semibold text-indigo-700 mb-3">⭐ Uyku Kalitesi</label>
                <select
                  value={formData.sleepQuality || ''}
                  onChange={(e) => handleInputChange('sleepQuality', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {sleepQualities.map((quality) => (
                    <option key={quality} value={quality}>{quality}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Stres ve İş Hayatı */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Stres Yönetimi
                </h3>
                <p className="text-amber-600 text-sm">Günlük stres seviyesi ve yönetimi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
                <label className="block text-sm font-semibold text-amber-700 mb-3">⚡ Stres Seviyesi</label>
                <select
                  value={formData.stressLevel || ''}
                  onChange={(e) => handleInputChange('stressLevel', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {stressLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
                <label className="block text-sm font-semibold text-amber-700 mb-3">🧘 Stres Yönetimi Yöntemleri</label>
                <textarea
                  value={formData.stressLevel || ''}
                  onChange={(e) => handleInputChange('stressLevel', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                  placeholder="Meditasyon, yoga, spor, hobi, sosyal aktiviteler, nefes egzersizleri..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  İş Hayatı
                </h3>
                <p className="text-blue-600 text-sm">Çalışma düzeni ve meslek aktivitesi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">⏰ Çalışma Saatleri</label>
                <select
                  value={formData.workSchedule || ''}
                  onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {workSchedules.map((schedule) => (
                    <option key={schedule} value={schedule}>{schedule}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">💼 Meslek Aktivite Seviyesi</label>
                <select
                  value={formData.occupationalActivity || ''}
                  onChange={(e) => handleInputChange('occupationalActivity', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {occupationalActivities.map((activity) => (
                    <option key={activity} value={activity}>{activity}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Beslenme Davranışları */}
        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-green-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Beslenme Davranışları
              </h3>
              <p className="text-green-600 text-sm">Yeme alışkanlıkları ve davranışları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
              <label className="block text-sm font-semibold text-green-700 mb-3">🍽️ Yeme Davranışları</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {eatingBehaviors.map((behavior) => {
                  const isSelected = formData.workSchedule?.split(',').includes(behavior) || false;
                  return (
                    <label key={behavior} className="flex items-center p-3 rounded-lg hover:bg-green-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentBehaviors = formData.workSchedule?.split(',').filter(b => b.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('workSchedule', [...currentBehaviors, behavior].join(','));
                          } else {
                            handleInputChange('workSchedule', currentBehaviors.filter(b => b !== behavior).join(','));
                          }
                        }}
                        className="mr-3 rounded text-green-600 focus:ring-green-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{behavior}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
              <label className="block text-sm font-semibold text-green-700 mb-3">📅 Günlük Rutin</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {dailyRoutines.map((routine) => {
                  const isSelected = formData.workSchedule?.split(',').includes(routine) || false;
                  return (
                    <label key={routine} className="flex items-center p-3 rounded-lg hover:bg-green-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentRoutines = formData.workSchedule?.split(',').filter(r => r.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('workSchedule', [...currentRoutines, routine].join(','));
                          } else {
                            handleInputChange('workSchedule', currentRoutines.filter(r => r !== routine).join(','));
                          }
                        }}
                        className="mr-3 rounded text-green-600 focus:ring-green-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{routine}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Sosyal Yaşam ve Çevresel Faktörler */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Sosyal Yaşam
                </h3>
                <p className="text-purple-600 text-sm">Sosyal aktiviteler ve destek sistemi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">🤝 Sosyal Destek</label>
                <select
                  value={formData.workSchedule || ''}
                  onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {socialSupportLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">🎉 Sosyal Aktiviteler</label>
                <textarea
                  value={formData.workSchedule || ''}
                  onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder="Hobiler, spor aktiviteleri, sosyal etkinlikler, arkadaş buluşmaları..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Çevresel Faktörler
                </h3>
                <p className="text-cyan-600 text-sm">Yaşam ortamı ve çevresel etkiler</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">🏠 Yaşam Ortamı</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {environmentalFactors.map((factor) => {
                    const isSelected = formData.workSchedule?.split(',').includes(factor) || false;
                    return (
                      <label key={factor} className="flex items-center p-3 rounded-lg hover:bg-cyan-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentFactors = formData.workSchedule?.split(',').filter(f => f.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('workSchedule', [...currentFactors, factor].join(','));
                            } else {
                              handleInputChange('workSchedule', currentFactors.filter(f => f !== factor).join(','));
                            }
                          }}
                          className="mr-3 rounded text-cyan-600 focus:ring-cyan-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{factor}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">🌍 Çevresel Etkiler</label>
                <textarea
                  value={formData.workSchedule || ''}
                  onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                  placeholder="Hava kirliliği, gürültü, stres faktörleri, yaşam kalitesi..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Teknoloji Kullanımı ve Modern Yaşam */}
        <div className="bg-gradient-to-br from-gray-50 via-slate-50 to-zinc-50 p-8 rounded-2xl border-2 border-gray-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-500 to-slate-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-600 to-slate-600 bg-clip-text text-transparent">
                Teknoloji ve Modern Yaşam
              </h3>
              <p className="text-gray-600 text-sm">Teknoloji kullanımı ve modern yaşam etkileri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <label className="block text-sm font-semibold text-gray-700 mb-3">📱 Teknoloji Kullanımı</label>
              <textarea
                value={formData.workSchedule || ''}
                onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all text-lg font-medium resize-none"
                placeholder="Telefon kullanım süresi, sosyal medya, ekran süresi, uygulama kullanımı..."
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <label className="block text-sm font-semibold text-gray-700 mb-3">🚗 Ulaşım ve Hareket</label>
              <textarea
                value={formData.workSchedule || ''}
                onChange={(e) => handleInputChange('workSchedule', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-all text-lg font-medium resize-none"
                placeholder="Araç kullanımı, toplu taşıma, yürüme, bisiklet, asansör/merdiven..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Yaşam Tarzı Özeti Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border-2 border-gray-200 shadow-xl sticky top-4">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700">Yaşam Tarzı Özeti</h3>
              <p className="text-gray-500 text-xs">Hızlı değerlendirme</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🚬 Sigara Durumu</h4>
              <div className="text-sm text-gray-600">
                {formData.smokingStatus ? 
                  formData.smokingStatus.split(' ')[0] : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">😴 Uyku Kalitesi</h4>
              <div className="text-sm text-gray-600">
                {formData.sleepHours ? 
                  formData.sleepHours + ' saat' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">⚡ Stres Seviyesi</h4>
              <div className="text-sm text-gray-600">
                {formData.stressLevel ? 
                  formData.stressLevel.split(' ')[0] : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">💼 İş Aktivitesi</h4>
              <div className="text-sm text-gray-600">
                {formData.occupationalActivity ? 
                  formData.occupationalActivity.split(' ')[0] : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🍽️ Yeme Davranışı</h4>
              <div className="text-sm text-gray-600">
                {formData.workSchedule && formData.workSchedule.includes('Düzenli') ? 
                  'Düzenli' : 
                  'Düzensiz'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 