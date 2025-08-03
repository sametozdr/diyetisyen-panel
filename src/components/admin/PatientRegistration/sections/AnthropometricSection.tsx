import React from 'react';
import { Scale, Activity, User } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const AnthropometricSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Temel Ölçümler */}
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Temel Ölçümler
              </h3>
              <p className="text-emerald-600 text-sm">Boy, kilo ve BMI hesaplamaları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
              <label className="block text-sm font-semibold text-emerald-700 mb-3 flex items-center">
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-2">
                  <span className="text-emerald-600 text-xs font-bold">H</span>
                </div>
                Boy (cm)
              </label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => handleInputChange('height', e.target.value)}
                className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                placeholder="170"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
              <label className="block text-sm font-semibold text-emerald-700 mb-3 flex items-center">
                <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-2">
                  <span className="text-emerald-600 text-xs font-bold">W</span>
                </div>
                Ağırlık (kg)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => handleInputChange('weight', e.target.value)}
                className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                placeholder="70.5"
              />
            </div>
            
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 flex items-center opacity-90">
                <div className="w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-2">
                  <span className="text-white text-xs font-bold">BMI</span>
                </div>
                Vücut Kitle İndeksi
              </label>
              <div className="text-3xl font-bold mb-2">
                {formData.bmi || '--'}
              </div>
              <div className="text-sm opacity-80">
                {formData.bmi ? 
                  (parseFloat(formData.bmi) < 18.5 ? '⚠️ Zayıf' : 
                   parseFloat(formData.bmi) < 25 ? '✅ Normal' :
                   parseFloat(formData.bmi) < 30 ? '⚠️ Kilolu' : '🚨 Obez') : 
                  'Otomatik hesaplanır'}
              </div>
            </div>
          </div>
        </div>

        {/* Çevre Ölçümleri */}
        <div className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 p-8 rounded-2xl border-2 border-orange-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Çevre Ölçümleri
              </h3>
              <p className="text-orange-600 text-sm">Vücut çevre ölçümleri ve oranları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">Bel Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.waistCircumference}
                onChange={(e) => handleInputChange('waistCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-lg font-medium"
                placeholder="80"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">Kalça Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.hipCircumference}
                onChange={(e) => handleInputChange('hipCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-lg font-medium"
                placeholder="100"
              />
            </div>
            
            <div className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">Bel/Kalça Oranı</label>
              <div className="text-2xl font-bold mb-2">
                {formData.waistToHipRatio || '--'}
              </div>
              <div className="text-xs opacity-80">
                {formData.waistToHipRatio ? 
                  (parseFloat(formData.waistToHipRatio) > (formData.gender === 'male' ? 0.9 : 0.8) ? '⚠️ Yüksek' : '✅ Normal') : 
                  'Otomatik hesaplanır'}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">Boyun Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.neckCircumference || ''}
                onChange={(e) => handleInputChange('neckCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-lg font-medium"
                placeholder="35"
              />
            </div>
          </div>
        </div>

        {/* İlave Çevre Ölçümleri */}
        <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Detaylı Çevre Ölçümleri
              </h3>
              <p className="text-amber-600 text-sm">Kas kütlesi ve vücut simetrisi değerlendirmesi</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">🦾 Üst Kol Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.upperArmCircumference || ''}
                onChange={(e) => handleInputChange('upperArmCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                placeholder="28"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">💪 Ön Kol Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.forearmCircumference || ''}
                onChange={(e) => handleInputChange('forearmCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                placeholder="25"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">🦵 Uyluk Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.thighCircumference || ''}
                onChange={(e) => handleInputChange('thighCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                placeholder="55"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">🦵 Baldır Çevresi (cm)</label>
              <input
                type="number"
                step="0.5"
                value={formData.calfCircumference || ''}
                onChange={(e) => handleInputChange('calfCircumference', e.target.value)}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                placeholder="36"
              />
            </div>
          </div>

          {/* Vücut Oranları */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">📏 Bel/Boy Oranı</label>
              <div className="text-2xl font-bold mb-2">
                {formData.waistToHeightRatio || '--'}
              </div>
              <div className="text-xs opacity-80">
                {formData.waistToHeightRatio ? 
                  (parseFloat(formData.waistToHeightRatio) >= 0.5 ? '⚠️ Risk yüksek' : '✅ Normal') : 
                  'Otomatik hesaplanır (bel/boy)'}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">💪 Üst Kol Kas Çevresi</label>
              <div className="text-2xl font-bold mb-2">
                {formData.upperArmMuscleCircumference || '--'} cm
              </div>
              <div className="text-xs opacity-80">
                Protein rezerv göstergesi
              </div>
            </div>
          </div>
        </div>

        {/* Skinfold (Deri Kıvrım) Ölçümleri */}
        <div className="bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 p-8 rounded-2xl border-2 border-teal-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Skinfold (Deri Kıvrım) Ölçümleri
              </h3>
              <p className="text-teal-600 text-sm">Profesyonel kaliper ile vücut yağ dağılımı analizi - ISAK standardı</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">T</span>
                Triceps (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.tricepsSkinfold || ''}
                onChange={(e) => handleInputChange('tricepsSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="12.5"
              />
              <p className="text-xs text-teal-600 mt-2">Kol arkası orta noktası</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">B</span>
                Biceps (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.bicepsSkinfold || ''}
                onChange={(e) => handleInputChange('bicepsSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="8.0"
              />
              <p className="text-xs text-teal-600 mt-2">Kol önü orta noktası</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">S</span>
                Subscapular (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.subscapularSkinfold || ''}
                onChange={(e) => handleInputChange('subscapularSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="15.0"
              />
              <p className="text-xs text-teal-600 mt-2">Kürek kemiği altı</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">I</span>
                Suprailiac (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.suprailiacSkinfold || ''}
                onChange={(e) => handleInputChange('suprailiacSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="18.5"
              />
              <p className="text-xs text-teal-600 mt-2">Kalça kemiği üstü</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">A</span>
                Abdominal (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.abdominalSkinfold || ''}
                onChange={(e) => handleInputChange('abdominalSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="20.0"
              />
              <p className="text-xs text-teal-600 mt-2">Göbek yan 5cm</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">F</span>
                Front Thigh (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.frontThighSkinfold || ''}
                onChange={(e) => handleInputChange('frontThighSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="22.0"
              />
              <p className="text-xs text-teal-600 mt-2">Uyluk ön orta nokta</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-teal-100">
              <label className="block text-sm font-semibold text-teal-700 mb-3 flex items-center">
                <span className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mr-2 text-teal-600 text-xs">C</span>
                Medial Calf (mm)
              </label>
              <input
                type="number"
                step="0.5"
                value={formData.medialCalfSkinfold || ''}
                onChange={(e) => handleInputChange('medialCalfSkinfold', e.target.value)}
                className="w-full px-4 py-4 border-2 border-teal-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-lg font-medium"
                placeholder="10.5"
              />
              <p className="text-xs text-teal-600 mt-2">Baldır iç maksimum çevre</p>
            </div>
            
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">Σ Sum of 7 Skinfolds</label>
              <div className="text-3xl font-bold mb-2">
                {formData.sumOf7Skinfolds ? `${formData.sumOf7Skinfolds} mm` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Vücut yağ oranı tahmini için
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-teal-100 to-cyan-100 rounded-lg">
            <h4 className="font-semibold text-teal-800 mb-2">📏 Skinfold Protokolü:</h4>
            <ul className="text-sm text-teal-700 space-y-1">
              <li>• Ölçümler sağ vücut yarısından alınır</li>
              <li>• Her noktadan 3 ölçüm alınarak ortalaması hesaplanır</li>
              <li>• Kaliper 2 saniye bekleme ile okunur</li>
              <li>• 0.5mm hassasiyetle ölçüm yapılır</li>
            </ul>
          </div>
        </div>

        {/* Hesaplanan Parametreler */}
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Hesaplanan Parametreler
              </h3>
              <p className="text-emerald-600 text-sm">Otomatik hesaplanan vücut kompozisyonu değerleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">⚖️ İdeal Ağırlık</label>
              <div className="text-3xl font-bold mb-2">
                {formData.idealWeight ? `${formData.idealWeight} kg` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Devine formülü ile hesaplanan
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-teal-500 to-cyan-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">📐 Vücut Yüzey Alanı</label>
              <div className="text-3xl font-bold mb-2">
                {formData.bodySurfaceArea ? `${formData.bodySurfaceArea} m²` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Mosteller formülü ile hesaplanan
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-6 rounded-xl shadow-lg text-white">
              <label className="block text-sm font-semibold mb-3 opacity-90">🔥 Vücut Yağı (Skinfold)</label>
              <div className="text-3xl font-bold mb-2">
                {formData.bodyFatPercentage ? `${formData.bodyFatPercentage}%` : '--'}
              </div>
              <div className="text-sm opacity-80">
                Jackson-Pollock 7-site formülü
              </div>
            </div>
          </div>
        </div>

        {/* Postür ve Fiziksel Değerlendirme */}
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-8 rounded-2xl border-2 border-indigo-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Postür ve Fiziksel Değerlendirme
              </h3>
              <p className="text-indigo-600 text-sm">Vücut duruşu ve fiziksel performans ölçümleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">🤏 Elle Tutma Gücü (kg)</label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  step="0.5"
                  value={formData.handGripStrengthRight || ''}
                  onChange={(e) => handleInputChange('handGripStrengthRight', e.target.value)}
                  placeholder="Sağ el"
                  className="px-3 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
                <input
                  type="number"
                  step="0.5"
                  value={formData.handGripStrengthLeft || ''}
                  onChange={(e) => handleInputChange('handGripStrengthLeft', e.target.value)}
                  placeholder="Sol el"
                  className="px-3 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">📐 Postür Skoru</label>
              <select
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                value={formData.postureScore || ''}
                onChange={(e) => handleInputChange('postureScore', e.target.value)}
              >
                <option value="">Postür değerlendirmesi seçin</option>
                <option value="excellent">⭐⭐⭐⭐⭐ Mükemmel</option>
                <option value="good">⭐⭐⭐⭐ İyi</option>
                <option value="fair">⭐⭐⭐ Orta</option>
                <option value="poor">⭐⭐ Kötü</option>
                <option value="very-poor">⭐ Çok kötü</option>
              </select>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">🏃 Vücut Tipi</label>
              <select
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                value={formData.bodyType || ''}
                onChange={(e) => handleInputChange('bodyType', e.target.value)}
              >
                <option value="">Vücut tipini seçin</option>
                <option value="ectomorph">🏃 Ektomorf (İnce yapılı)</option>
                <option value="mesomorph">💪 Mezomorf (Atletik yapılı)</option>
                <option value="endomorph">🫃 Endomorf (Dolgun yapılı)</option>
                <option value="ecto-meso">🏃💪 Ekto-Mezomorf</option>
                <option value="meso-endo">💪🫃 Mezo-Endomorf</option>
              </select>
            </div>
          </div>
        </div>

        {/* Vücut Kompozisyonu */}
        <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Vücut Kompozisyonu
              </h3>
              <p className="text-purple-600 text-sm">Yağ, kas ve su oranları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">Vücut Yağ Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyFatPercentage || ''}
                onChange={(e) => handleInputChange('bodyFatPercentage', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="20.5"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">Kas Kütlesi Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.muscleMassPercentage || ''}
                onChange={(e) => handleInputChange('muscleMassPercentage', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="35.2"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">Vücut Su Oranı (%)</label>
              <input
                type="number"
                step="0.1"
                value={formData.bodyWater || ''}
                onChange={(e) => handleInputChange('bodyWater', e.target.value)}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium"
                placeholder="55.8"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-100 p-6 rounded-2xl border-2 border-emerald-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Scale className="w-6 h-6 mr-3 text-emerald-600" />
            Antropometrik Analiz
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-emerald-600 text-lg">2/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full transition-all duration-500" style={{width: '15.4%'}}></div>
            </div>
            
            {formData.bmi && (
              <div className="mt-4 p-4 bg-white rounded-xl border-2 border-emerald-100 shadow-md">
                <p className="text-xs text-gray-600 mb-2 font-semibold">📊 BMI Değerlendirmesi:</p>
                <p className="font-bold text-emerald-700 text-lg">
                  {parseFloat(formData.bmi) < 18.5 ? '⚠️ Zayıf' : 
                   parseFloat(formData.bmi) < 25 ? '✅ Normal' :
                   parseFloat(formData.bmi) < 30 ? '⚠️ Kilolu' : '🚨 Obez'}
                </p>
                <div className="mt-2 text-xs text-gray-500">
                  BMI: {formData.bmi} kg/m²
                </div>
              </div>
            )}
            
            {formData.waistToHipRatio && (
              <div className="mt-4 p-4 bg-white rounded-xl border-2 border-orange-100 shadow-md">
                <p className="text-xs text-gray-600 mb-2 font-semibold">📏 Bel/Kalça Oranı:</p>
                <p className="font-bold text-orange-700 text-lg">
                  {parseFloat(formData.waistToHipRatio) > (formData.gender === 'male' ? 0.9 : 0.8) ? '⚠️ Yüksek Risk' : '✅ Normal'}
                </p>
                <div className="mt-2 text-xs text-gray-500">
                  Oran: {formData.waistToHipRatio}
                </div>
              </div>
            )}
            
            <div className="mt-6 p-3 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🎯 <strong>Antropometrik ölçümler</strong> hastanın genel sağlık durumunu değerlendirmek için kritik veriler sağlar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 