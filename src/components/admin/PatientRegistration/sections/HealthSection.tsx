import React from 'react';
import { Shield, Zap, Heart, Eye, Brain, Coffee, Droplets, Activity } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const HealthSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const energyLevels = [
    'Çok düşük',
    'Düşük',
    'Orta',
    'İyi',
    'Çok iyi'
  ];

  const digestiveIssues = [
    'Hiç yok',
    'Hafif (ara sıra)',
    'Orta (haftada birkaç)',
    'Sık (günde birkaç)',
    'Çok sık (sürekli)'
  ];

  const sleepQualities = [
    'Çok kötü',
    'Kötü',
    'Orta',
    'İyi',
    'Çok iyi'
  ];

  const stressLevels = [
    'Çok düşük',
    'Düşük',
    'Orta',
    'Yüksek',
    'Çok yüksek'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Enerji Seviyesi ve Sindirim */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 p-8 rounded-2xl border-2 border-yellow-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                  Enerji Seviyesi
                </h3>
                <p className="text-yellow-600 text-sm">Günlük enerji ve yorgunluk durumu</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-100">
                <label className="block text-sm font-semibold text-yellow-700 mb-3">⚡ Enerji Seviyesi</label>
                <select
                  value={formData.energyLevel || ''}
                  onChange={(e) => handleInputChange('energyLevel', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {energyLevels.map((level) => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-yellow-100">
                <label className="block text-sm font-semibold text-yellow-700 mb-3">😴 Yorgunluk Detayları</label>
                <textarea
                  value={formData.energyLevel || ''}
                  onChange={(e) => handleInputChange('energyLevel', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all text-lg font-medium resize-none"
                  placeholder="Günün hangi saatlerinde, hangi aktivitelerden sonra, süresi..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Sindirim Sağlığı
                </h3>
                <p className="text-emerald-600 text-sm">Sindirim sistemi ve bağırsak sağlığı</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🫁 Sindirim Problemleri</label>
                <select
                  value={formData.digestiveIssues || ''}
                  onChange={(e) => handleInputChange('digestiveIssues', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {digestiveIssues.map((issue) => (
                    <option key={issue} value={issue}>{issue}</option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">📝 Sindirim Detayları</label>
                <textarea
                  value={formData.digestiveIssues || ''}
                  onChange={(e) => handleInputChange('digestiveIssues', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium resize-none"
                  placeholder="Gaz, şişkinlik, kabızlık, ishal, mide ağrısı, reflü..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Cilt ve Eklem Sağlığı */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-8 rounded-2xl border-2 border-pink-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Cilt Sağlığı
                </h3>
                <p className="text-pink-600 text-sm">Cilt durumu ve problemleri</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-pink-100">
              <label className="block text-sm font-semibold text-pink-700 mb-3">👁️ Cilt Durumu</label>
              <textarea
                value={formData.skinCondition || ''}
                onChange={(e) => handleInputChange('skinCondition', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all text-lg font-medium resize-none"
                placeholder="Akne, egzama, kuruluk, yağlanma, alerjik reaksiyonlar, sivilce..."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Eklem ve Kas Sağlığı
                </h3>
                <p className="text-blue-600 text-sm">Eklem ağrıları ve kas problemleri</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">🦴 Eklem Ağrıları</label>
              <textarea
                value={formData.jointPain || ''}
                onChange={(e) => handleInputChange('jointPain', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Hangi eklemler, ağrı şiddeti, hareket kısıtlılığı, şişlik..."
              />
            </div>
          </div>
        </div>

        {/* Baş Ağrısı ve Konsantrasyon */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Baş Ağrısı ve Konsantrasyon
                </h3>
                <p className="text-purple-600 text-sm">Baş ağrısı ve odaklanma problemleri</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">🤕 Baş Ağrısı</label>
                <textarea
                  value={formData.headaches || ''}
                  onChange={(e) => handleInputChange('headaches', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder="Sıklığı, şiddeti, türü (migren, gerilim), tetikleyiciler..."
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">🧠 Konsantrasyon</label>
                <textarea
                  value={formData.concentration || ''}
                  onChange={(e) => handleInputChange('concentration', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder="Odaklanma problemleri, unutkanlık, beyin sisi, dikkat dağınıklığı..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Ruh Hali ve İştah
                </h3>
                <p className="text-cyan-600 text-sm">Duygu durumu ve iştah değişiklikleri</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">😊 Ruh Hali</label>
                <textarea
                  value={formData.mood || ''}
                  onChange={(e) => handleInputChange('mood', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                  placeholder="Genel ruh hali, duygu değişiklikleri, motivasyon, stres..."
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
                <label className="block text-sm font-semibold text-cyan-700 mb-3">🍽️ İştah Durumu</label>
                <textarea
                  value={formData.appetite || ''}
                  onChange={(e) => handleInputChange('appetite', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                  placeholder="İştah seviyesi, değişiklikler, tat alma değişiklikleri..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-cyan-50 to-blue-100 p-6 rounded-2xl border-2 border-cyan-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Shield className="w-6 h-6 mr-3 text-cyan-600" />
            Sağlık Durumu
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-cyan-600 text-lg">12/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full transition-all duration-500" style={{width: '92.3%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Enerji seviyesi metabolizma için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Sindirim sağlığı beslenme için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Genel sağlık durumu önemli</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🏥 <strong>İpucu:</strong> Sağlık durumu beslenme planının başarısını etkiler.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 