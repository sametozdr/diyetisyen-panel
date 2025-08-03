import React from 'react';
import { Activity, Dumbbell, Timer, Target, TrendingUp, Footprints, Zap, Users, Clock, Heart } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const ActivitySection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const activityLevels = [
    { value: 'sedentary', label: 'Sedanter', description: 'Masa başı işi, minimal aktivite', multiplier: '1.2', color: 'from-gray-400 to-gray-500' },
    { value: 'light', label: 'Hafif Aktif', description: 'Hafif egzersiz 1-3 gün/hafta', multiplier: '1.375', color: 'from-blue-400 to-blue-500' },
    { value: 'moderate', label: 'Orta Aktif', description: 'Orta egzersiz 3-5 gün/hafta', multiplier: '1.55', color: 'from-green-400 to-green-500' },
    { value: 'active', label: 'Aktif', description: 'Yoğun egzersiz 6-7 gün/hafta', multiplier: '1.725', color: 'from-orange-400 to-orange-500' },
    { value: 'very-active', label: 'Çok Aktif', description: 'Çok yoğun egzersiz, fiziksel iş', multiplier: '1.9', color: 'from-red-400 to-red-500' }
  ];

  const exerciseTypes = [
    'Kardiyovasküler (Yürüyüş, Koşu)',
    'Kuvvet Antrenmanı (Ağırlık)',
    'Pilates/Yoga',
    'Yüzme',
    'Bisiklet',
    'Tenis/Raket Sporları',
    'Takım Sporları',
    'Dans',
    'Dövüş Sanatları',
    'Ev İşleri/Bahçıvanlık',
    'Diğer'
  ];

  const exerciseFrequencies = [
    'Hiç yapmıyorum',
    'Haftada 1 gün',
    'Haftada 2-3 gün',
    'Haftada 4-5 gün',
    'Her gün',
    'Günde birkaç kez'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Aktivite Seviyesi */}
        <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Günlük Aktivite Seviyesi
              </h3>
              <p className="text-orange-600 text-sm">Metabolik hız ve kalori ihtiyacı hesaplaması</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activityLevels.map((level) => (
              <label 
                key={level.value}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-lg ${
                  formData.activityLevel === level.value
                    ? 'border-orange-500 bg-gradient-to-r from-orange-50 to-amber-50 shadow-lg transform scale-105'
                    : 'border-orange-200 hover:border-orange-300 bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="activityLevel"
                  value={level.value}
                  checked={formData.activityLevel === level.value}
                  onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                  className="sr-only"
                />
                <div className="text-center">
                  <div className="font-bold text-gray-800 mb-2">{level.label}</div>
                  <div className="text-sm text-gray-600 mb-3">{level.description}</div>
                  <div className={`text-xs bg-gradient-to-r ${level.color} text-white px-3 py-1 rounded-full inline-block font-medium`}>
                    BMR × {level.multiplier}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Egzersiz Detayları */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Egzersiz Alışkanlıkları
                </h3>
                <p className="text-blue-600 text-sm">Detaylı egzersiz profili ve tercihleri</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">⏰ Egzersiz Sıklığı</label>
                <select
                  value={formData.exerciseFrequency || ''}
                  onChange={(e) => handleInputChange('exerciseFrequency', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {exerciseFrequencies.map((freq) => (
                    <option key={freq} value={freq}>{freq}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">⏱️ Egzersiz Süresi (dakika/gün)</label>
                <input
                  type="number"
                  value={formData.exerciseDuration || ''}
                  onChange={(e) => handleInputChange('exerciseDuration', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                  placeholder="Örn: 30"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
                <label className="block text-sm font-semibold text-blue-700 mb-3">🏃 Tercih Edilen Egzersiz Türleri</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {exerciseTypes.map((type) => {
                    const isSelected = formData.exerciseType?.split(',').includes(type) || false;
                    return (
                      <label key={type} className="flex items-center p-3 rounded-lg hover:bg-blue-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentTypes = formData.exerciseType?.split(',').filter(t => t.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('exerciseType', [...currentTypes, type].join(','));
                            } else {
                              handleInputChange('exerciseType', currentTypes.filter(t => t !== type).join(','));
                            }
                          }}
                          className="mr-3 rounded text-blue-600 focus:ring-blue-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{type}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Footprints className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Günlük Hareket
                </h3>
                <p className="text-emerald-600 text-sm">Adım sayısı ve sedanter yaşam analizi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">👣 Günlük Adım Sayısı</label>
                <input
                  type="number"
                  value={formData.stepCount || ''}
                  onChange={(e) => handleInputChange('stepCount', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                  placeholder="Örn: 8000"
                />
                <p className="text-xs text-emerald-600 mt-2">
                  💡 İdeal: 8,000-10,000 adım/gün
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🪑 Günlük Sedanter Süre (saat)</label>
                <input
                  type="number"
                  value={formData.sedentaryHours || ''}
                  onChange={(e) => handleInputChange('sedentaryHours', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                  placeholder="Örn: 8"
                />
                <p className="text-xs text-emerald-600 mt-2">
                  ⚠️ 8+ saat/gün riskli kabul edilir
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🎯 Fitness Hedefleri</label>
                <textarea
                  value={formData.fitnessGoals || ''}
                  onChange={(e) => handleInputChange('fitnessGoals', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium resize-none"
                  placeholder="Kilo verme, kas kazanma, dayanıklılık artırma..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Spor Geçmişi ve Fiziksel Kısıtlamalar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Spor Geçmişi
                </h3>
                <p className="text-purple-600 text-sm">Geçmiş spor deneyimleri ve başarıları</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <textarea
                value={formData.sportsHistory || ''}
                onChange={(e) => handleInputChange('sportsHistory', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                placeholder="Hangi sporları yaptınız? Ne kadar süre? Başarılarınız..."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-8 rounded-2xl border-2 border-rose-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                  Fiziksel Kısıtlamalar
                </h3>
                <p className="text-rose-600 text-sm">Egzersiz yaparken dikkat edilmesi gerekenler</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
              <textarea
                value={formData.physicalLimitations || ''}
                onChange={(e) => handleInputChange('physicalLimitations', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                placeholder="Sakatlık, kronik hastalık, ağrı, hareket kısıtlılığı..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-2xl border-2 border-orange-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Activity className="w-6 h-6 mr-3 text-orange-600" />
            Aktivite Değerlendirmesi
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-orange-600 text-lg">5/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-orange-400 to-amber-500 h-3 rounded-full transition-all duration-500" style={{width: '38.5%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Aktivite seviyesi BMR hesaplaması için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Egzersiz tercihleri kişiselleştirme için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Günlük hareket metabolik sağlık için</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🎯 <strong>İpucu:</strong> Aktivite seviyesi doğru belirlenirse kalori ihtiyacı daha doğru hesaplanır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 