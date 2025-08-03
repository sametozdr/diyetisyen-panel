import React from 'react';
import { Activity, Users, Zap } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const TanitaAnalysisSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Temel Tanita Parametreleri */}
        <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Tanita Profesyonel Vücut Analizi
              </h3>
              <p className="text-purple-600 text-sm">Bioelectrical Impedance Analysis (BIA) - MC-980 Serisi</p>
            </div>
          </div>
          
          {/* Vücut Kompozisyonu Detayları */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🔥 Vücut Yağ Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyFatPercentage || ''}
                onChange={(e) => handleInputChange('bodyFatPercentage', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="22.5"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🔥 Yağ Kütlesi (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.fatMass || ''}
                onChange={(e) => handleInputChange('fatMass', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="15.2"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">💪 Kas Kütlesi (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.muscleMass || ''}
                onChange={(e) => handleInputChange('muscleMass', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="45.8"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">💧 Vücut Su Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyWater || ''}
                onChange={(e) => handleInputChange('bodyWater', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="55.2"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🫀 Visseral Yağ (seviye)</label>
              <input
                type="number"
                step="0.1"
                value={formData.visceralFat || ''}
                onChange={(e) => handleInputChange('visceralFat', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="8.5"
              />
              <p className="text-xs text-purple-600 mt-2">1-12 normal, &gt;12 yüksek</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🦴 Kemik Kütlesi (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.boneMass || ''}
                onChange={(e) => handleInputChange('boneMass', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="2.8"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🧬 Protein Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.proteinPercentage || ''}
                onChange={(e) => handleInputChange('proteinPercentage', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="18.2"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">⚡ Mineral Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.mineralPercentage || ''}
                onChange={(e) => handleInputChange('mineralPercentage', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="3.8"
              />
            </div>
          </div>

          {/* Metabolik Veriler */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="bg-gradient-to-br from-purple-500 to-indigo-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">🔥 Metabolik Yaş</label>
              <div className="text-3xl font-bold mb-2">
                {formData.metabolicAge || '--'} yaş
              </div>
              <div className="text-sm opacity-80">
                Kronolojik yaş ile karşılaştırma
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-500 to-violet-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">🏃 Vücut Tipi Skoru</label>
              <div className="text-3xl font-bold mb-2">
                {formData.physiqueRating || '--'}
              </div>
              <div className="text-sm opacity-80">
                1-9 arası fizik sınıflandırması
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-violet-500 to-purple-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">💪 Kas Kalitesi</label>
              <div className="text-3xl font-bold mb-2">
                {formData.muscleQuality || '--'}
              </div>
              <div className="text-sm opacity-80">
                Kas dokusu kalite değerlendirmesi
              </div>
            </div>
          </div>
        </div>

        {/* Segmental Analiz */}
        <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Segmental Vücut Analizi
              </h3>
              <p className="text-cyan-600 text-sm">Bölgesel kas ve yağ dağılımı - 5 segmentli ölçüm</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Kas Kütlesi Segmental */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-cyan-800 mb-4 flex items-center">
                <span className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center mr-2 text-cyan-600 text-xs">💪</span>
                Segmental Kas Kütlesi (kg)
              </h4>
              
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🫃 Gövde</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.trunkMuscle || ''}
                    onChange={(e) => handleInputChange('trunkMuscle', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="22.5"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦾 Sağ Kol</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.rightArmMuscle || ''}
                    onChange={(e) => handleInputChange('rightArmMuscle', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="3.2"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦾 Sol Kol</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.leftArmMuscle || ''}
                    onChange={(e) => handleInputChange('leftArmMuscle', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="3.1"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦵 Sağ Bacak</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.rightLegMuscle || ''}
                    onChange={(e) => handleInputChange('rightLegMuscle', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="8.5"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦵 Sol Bacak</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.leftLegMuscle || ''}
                    onChange={(e) => handleInputChange('leftLegMuscle', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="8.3"
                  />
                </div>
              </div>
            </div>

            {/* Yağ Kütlesi Segmental */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-cyan-800 mb-4 flex items-center">
                <span className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center mr-2 text-cyan-600 text-xs">🔥</span>
                Segmental Yağ Oranı (%)
              </h4>
              
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🫃 Gövde</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.trunkFat || ''}
                    onChange={(e) => handleInputChange('trunkFat', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="25.8"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦾 Sağ Kol</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.rightArmFat || ''}
                    onChange={(e) => handleInputChange('rightArmFat', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="18.5"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦾 Sol Kol</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.leftArmFat || ''}
                    onChange={(e) => handleInputChange('leftArmFat', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="18.2"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦵 Sağ Bacak</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.rightLegFat || ''}
                    onChange={(e) => handleInputChange('rightLegFat', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="22.1"
                  />
                </div>
                
                <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100 flex items-center justify-between">
                  <label className="text-sm font-medium text-cyan-700">🦵 Sol Bacak</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.leftLegFat || ''}
                    onChange={(e) => handleInputChange('leftLegFat', e.target.value)}
                    className="w-24 px-3 py-2 border border-cyan-200 rounded-lg focus:ring-2 focus:ring-cyan-500 text-center"
                    placeholder="21.8"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-lg">
            <h4 className="font-semibold text-cyan-800 mb-2">📊 Segmental Analiz Faydaları:</h4>
            <ul className="text-sm text-cyan-700 space-y-1">
              <li>• Kas ve yağ dengesizliklerini tespit eder</li>
              <li>• Antrenman programı optimizasyonu sağlar</li>
              <li>• Rehabilitasyon sürecini izler</li>
              <li>• Vücut simetrisini değerlendirir</li>
            </ul>
          </div>
        </div>

        {/* Metabolik Hesaplamalar */}
        <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-8 rounded-2xl border-2 border-pink-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                Metabolik Hesaplamalar
              </h3>
              <p className="text-pink-600 text-sm">BMR ve kalori ihtiyaçları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-500 to-red-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">Bazal Metabolik Hız (BMR)</label>
              <div className="text-3xl font-bold mb-2">
                {formData.bmr ? `${formData.bmr} kcal` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Günlük temel enerji ihtiyacı
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-red-500 to-orange-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">Günlük Kalori İhtiyacı</label>
              <div className="text-3xl font-bold mb-2">
                {formData.dailyCalorieNeed ? `${formData.dailyCalorieNeed} kcal` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Aktivite ile toplam ihtiyaç
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-purple-50 to-indigo-100 p-6 rounded-2xl border-2 border-purple-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Activity className="w-6 h-6 mr-3 text-purple-600" />
            Tanita Analizi
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-purple-600 text-lg">3/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-purple-400 to-indigo-500 h-3 rounded-full transition-all duration-500" style={{width: '23.1%'}}></div>
            </div>
            
            {formData.bmr && (
              <div className="mt-4 p-4 bg-white rounded-xl border-2 border-purple-100 shadow-md">
                <p className="text-xs text-gray-600 mb-2 font-semibold">🔥 BMR Hesaplaması:</p>
                <p className="font-bold text-purple-700 text-lg">
                  {formData.bmr} kcal/gün
                </p>
                <div className="mt-2 text-xs text-gray-500">
                  Dinlenme durumunda enerji ihtiyacı
                </div>
              </div>
            )}
            
            <div className="mt-6 p-3 bg-gradient-to-r from-purple-100 to-indigo-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                ⚡ <strong>Tanita analizi</strong> vücut kompozisyonunu detaylı şekilde analiz eder ve metabolik verileri sağlar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 