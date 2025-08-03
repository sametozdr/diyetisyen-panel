import React from 'react';
import { Pill, Zap, Heart, Eye, Shield, Leaf, Droplets, Sun } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const VitaminsSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const vitaminDeficiencies = [
    'D Vitamini',
    'B12 Vitamini',
    'Folik Asit',
    'Demir',
    'Çinko',
    'Magnezyum',
    'Kalsiyum',
    'Omega-3',
    'Diğer'
  ];

  const supplementTypes = [
    'Multivitamin',
    'D Vitamini',
    'B12 Vitamini',
    'Demir',
    'Kalsiyum',
    'Omega-3',
    'Protein Tozu',
    'Probiyotik',
    'Diğer'
  ];

  const supplementDurations = [
    '1 aydan az',
    '1-6 ay',
    '6 ay-1 yıl',
    '1-2 yıl',
    '2+ yıl',
    'Düzensiz'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Vitamin Eksiklikleri */}
        <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-green-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Vitamin Eksiklikleri
              </h3>
              <p className="text-green-600 text-sm">Tespit edilen vitamin ve mineral eksiklikleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
              <label className="block text-sm font-semibold text-green-700 mb-3">🔬 Vitamin Eksiklikleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {vitaminDeficiencies.map((vitamin) => {
                  const isSelected = formData.vitaminDeficiencies?.split(',').includes(vitamin) || false;
                  return (
                    <label key={vitamin} className="flex items-center p-3 rounded-lg hover:bg-green-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentDeficiencies = formData.vitaminDeficiencies?.split(',').filter(v => v.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('vitaminDeficiencies', [...currentDeficiencies, vitamin].join(','));
                          } else {
                            handleInputChange('vitaminDeficiencies', currentDeficiencies.filter(v => v !== vitamin).join(','));
                          }
                        }}
                        className="mr-3 rounded text-green-600 focus:ring-green-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{vitamin}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
              <label className="block text-sm font-semibold text-green-700 mb-3">📊 Eksiklik Detayları</label>
              <textarea
                value={formData.vitaminDeficiencies || ''}
                onChange={(e) => handleInputChange('vitaminDeficiencies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-lg font-medium resize-none"
                placeholder="Eksiklik seviyesi, teşhis tarihi, belirtiler, doktor önerileri..."
              />
            </div>
          </div>
        </div>

        {/* Mevcut Takviyeler */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Mevcut Takviyeler
              </h3>
              <p className="text-blue-600 text-sm">Düzenli kullanılan vitamin ve mineral takviyeleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">💊 Takviye Türleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {supplementTypes.map((supplement) => {
                  const isSelected = formData.currentSupplements?.split(',').includes(supplement) || false;
                  return (
                    <label key={supplement} className="flex items-center p-3 rounded-lg hover:bg-blue-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentSupplements = formData.currentSupplements?.split(',').filter(s => s.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('currentSupplements', [...currentSupplements, supplement].join(','));
                          } else {
                            handleInputChange('currentSupplements', currentSupplements.filter(s => s !== supplement).join(','));
                          }
                        }}
                        className="mr-3 rounded text-blue-600 focus:ring-blue-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{supplement}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">⏰ Kullanım Süresi</label>
              <select
                value={formData.supplementDuration || ''}
                onChange={(e) => handleInputChange('supplementDuration', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {supplementDurations.map((duration) => (
                  <option key={duration} value={duration}>{duration}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📝 Takviye Detayları</label>
              <textarea
                value={formData.currentSupplements || ''}
                onChange={(e) => handleInputChange('currentSupplements', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Takviye adı, dozu, kullanım sıklığı, başlama tarihi, etkileri..."
              />
            </div>
          </div>
        </div>

        {/* Reçeteli Takviyeler ve Öneriler */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Reçeteli Takviyeler
                </h3>
                <p className="text-purple-600 text-sm">Doktor tarafından reçete edilen takviyeler</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">👨‍⚕️ Reçeteli Takviyeler</label>
              <textarea
                value={formData.prescribedSupplements || ''}
                onChange={(e) => handleInputChange('prescribedSupplements', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                placeholder="Doktor adı, takviye adı, dozu, kullanım süresi, kontroller..."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Takviye Önerileri
                </h3>
                <p className="text-amber-600 text-sm">Beslenme planına uygun takviye önerileri</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">💡 Önerilen Takviyeler</label>
              <textarea
                value={formData.prescribedSupplements || ''}
                onChange={(e) => handleInputChange('prescribedSupplements', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                placeholder="Beslenme planına uygun takviye önerileri, dozları, kullanım süreleri..."
              />
            </div>
          </div>
        </div>

        {/* Mineral Eksiklikleri */}
        <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Mineral Eksiklikleri
              </h3>
              <p className="text-cyan-600 text-sm">Demir, çinko, magnezyum ve diğer mineraller</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <label className="block text-sm font-semibold text-cyan-700 mb-3">🔬 Mineral Eksiklikleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {vitaminDeficiencies.map((mineral) => {
                  const isSelected = formData.mineralDeficiencies?.split(',').includes(mineral) || false;
                  return (
                    <label key={mineral} className="flex items-center p-3 rounded-lg hover:bg-cyan-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentDeficiencies = formData.mineralDeficiencies?.split(',').filter(m => m.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('mineralDeficiencies', [...currentDeficiencies, mineral].join(','));
                          } else {
                            handleInputChange('mineralDeficiencies', currentDeficiencies.filter(m => m !== mineral).join(','));
                          }
                        }}
                        className="mr-3 rounded text-cyan-600 focus:ring-cyan-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{mineral}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <label className="block text-sm font-semibold text-cyan-700 mb-3">📊 Mineral Detayları</label>
              <textarea
                value={formData.mineralDeficiencies || ''}
                onChange={(e) => handleInputChange('mineralDeficiencies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                placeholder="Mineral seviyeleri, test sonuçları, belirtiler, tedavi planı..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border-2 border-green-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Pill className="w-6 h-6 mr-3 text-green-600" />
            Vitamin/Mineral
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-green-600 text-lg">10/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-500" style={{width: '76.9%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Vitamin eksiklikleri beslenme planı için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Mevcut takviyeler etkileşim için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Mineral eksiklikleri sağlık için kritik</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                💡 <strong>İpucu:</strong> Takviyeler beslenme planına uygun olarak düzenlenmelidir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 