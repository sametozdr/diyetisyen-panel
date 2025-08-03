import React from 'react';
import { Heart, Pill, Brain, AlertTriangle, Activity, Users, Calendar, FileText, Zap, Eye, Droplets } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const MedicalSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const chronicDiseases = [
    'Diyabet (Tip 1)',
    'Diyabet (Tip 2)',
    'Prediyabet',
    'Hipertansiyon',
    'Kardiyovasküler Hastalık',
    'Koroner Arter Hastalığı',
    'Kalp Yetmezliği',
    'Aritmi',
    'Tiroid Hastalığı (Hipertiroidi)',
    'Tiroid Hastalığı (Hipotiroidi)',
    'Böbrek Hastalığı',
    'Karaciğer Hastalığı',
    'Kronik Obstrüktif Akciğer Hastalığı',
    'Astım',
    'Romatoid Artrit',
    'İnflamatuar Bağırsak Hastalığı',
    'Çölyak Hastalığı',
    'İrritabl Bağırsak Sendromu',
    'Kanser',
    'Depresyon',
    'Anksiyete',
    'Uyku Apnesi',
    'Gut',
    'Osteoporoz',
    'Osteoartrit',
    'Fibromiyalji',
    'Migren',
    'Epilepsi',
    'Multipl Skleroz',
    'Parkinson',
    'Alzheimer',
    'Diğer'
  ];

  const metabolicSyndromeCriteria = [
    'Abdominal Obezite (Bel çevresi >88cm kadın, >102cm erkek)',
    'Yüksek Trigliserid (>150 mg/dL)',
    'Düşük HDL (<50 mg/dL kadın, <40 mg/dL erkek)',
    'Yüksek Kan Basıncı (>130/85 mmHg)',
    'Yüksek Açlık Kan Şekeri (>100 mg/dL)'
  ];

  const surgicalProcedures = [
    'Kalp Ameliyatı (Bypass)',
    'Kalp Ameliyatı (Stent)',
    'Bariatrik Cerrahi (Tüp Mide)',
    'Bariatrik Cerrahi (Gastrik Bypass)',
    'Bariatrik Cerrahi (Gastrik Band)',
    'Tiroid Ameliyatı',
    'Kolon Ameliyatı',
    'Kolesistektomi',
    'Appendektomi',
    'Sezaryen',
    'Histerektomi',
    'Ortopedik Ameliyat',
    'Göz Ameliyatı',
    'Diş Ameliyatı',
    'Diğer'
  ];

  const medicationCategories = [
    'Metformin',
    'Sulfonilüreler',
    'DPP-4 İnhibitörleri',
    'GLP-1 Agonistleri',
    'SGLT2 İnhibitörleri',
    'İnsülin',
    'ACE İnhibitörleri',
    'ARB (Anjiyotensin Reseptör Blokerleri)',
    'Beta Blokerler',
    'Kalsiyum Kanal Blokerleri',
    'Diüretikler',
    'Statinler',
    'Fibratlar',
    'Levotiroksin',
    'Antikoagülanlar (Warfarin)',
    'Yeni Oral Antikoagülanlar',
    'NSAID',
    'Kortikosteroidler',
    'Antidepresanlar (SSRI)',
    'Antidepresanlar (SNRI)',
    'Antianksiyete İlaçları (Benzodiazepinler)',
    'Uyku İlaçları',
    'Proton Pompa İnhibitörleri',
    'Vitamin D',
    'Kalsiyum',
    'Demir',
    'B12 Vitamini',
    'Folik Asit',
    'Omega-3',
    'Diğer'
  ];

  const riskFactors = [
    'Aile Öyküsü (Diyabet)',
    'Aile Öyküsü (Kalp Hastalığı)',
    'Aile Öyküsü (Kanser)',
    'Aile Öyküsü (Obezite)',
    'Sigara Kullanımı',
    'Alkol Kullanımı',
    'Sedanter Yaşam',
    'Stresli Yaşam',
    'Uyku Bozuklukları',
    'Düşük Sosyoekonomik Durum',
    'Çevresel Toksinler',
    'Kronik Enfeksiyon',
    'Otoimmün Hastalık',
    'Endokrin Bozukluk',
    'Diğer'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Kronik Hastalıklar */}
        <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-8 rounded-2xl border-2 border-pink-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                Kronik Hastalıklar
              </h3>
              <p className="text-pink-600 text-sm">Mevcut kronik hastalıklar ve sağlık durumu</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-pink-100">
              <label className="block text-sm font-semibold text-pink-700 mb-3">🏥 Kronik Hastalıklar</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {chronicDiseases.map((disease) => {
                  const isSelected = formData.chronicDiseases?.split(',').includes(disease) || false;
                  return (
                    <label key={disease} className="flex items-center p-3 rounded-lg hover:bg-pink-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentDiseases = formData.chronicDiseases?.split(',').filter(d => d.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('chronicDiseases', [...currentDiseases, disease].join(','));
                          } else {
                            handleInputChange('chronicDiseases', currentDiseases.filter(d => d !== disease).join(','));
                          }
                        }}
                        className="mr-3 rounded text-pink-600 focus:ring-pink-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{disease}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-pink-100">
              <label className="block text-sm font-semibold text-pink-700 mb-3">📋 Hastalık Detayları</label>
              <textarea
                value={formData.chronicDiseases || ''}
                onChange={(e) => handleInputChange('chronicDiseases', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all text-lg font-medium resize-none"
                placeholder="Hastalık tanısı, teşhis tarihi, şiddet derecesi, komplikasyonlar, tedavi yanıtı..."
              />
            </div>
          </div>
        </div>

        {/* Metabolik Sendrom Değerlendirmesi */}
        <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Metabolik Sendrom Değerlendirmesi
              </h3>
              <p className="text-orange-600 text-sm">Metabolik sendrom kriterleri ve risk değerlendirmesi</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">⚡ Metabolik Sendrom Kriterleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {metabolicSyndromeCriteria.map((criterion) => {
                  const isSelected = formData.chronicDiseases?.split(',').includes(criterion) || false;
                  return (
                    <label key={criterion} className="flex items-center p-3 rounded-lg hover:bg-orange-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentCriteria = formData.chronicDiseases?.split(',').filter(c => c.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('chronicDiseases', [...currentCriteria, criterion].join(','));
                          } else {
                            handleInputChange('chronicDiseases', currentCriteria.filter(c => c !== criterion).join(','));
                          }
                        }}
                        className="mr-3 rounded text-orange-600 focus:ring-orange-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{criterion}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">📊 Risk Faktörleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {riskFactors.map((factor) => {
                  const isSelected = formData.chronicDiseases?.split(',').includes(factor) || false;
                  return (
                    <label key={factor} className="flex items-center p-3 rounded-lg hover:bg-orange-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentFactors = formData.chronicDiseases?.split(',').filter(f => f.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('chronicDiseases', [...currentFactors, factor].join(','));
                          } else {
                            handleInputChange('chronicDiseases', currentFactors.filter(f => f !== factor).join(','));
                          }
                        }}
                        className="mr-3 rounded text-orange-600 focus:ring-orange-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{factor}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Cerrahi Geçmişi */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Cerrahi Geçmişi
              </h3>
              <p className="text-blue-600 text-sm">Geçirilen ameliyatlar ve cerrahi işlemler</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">🔪 Ameliyat Türleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {surgicalProcedures.map((procedure) => {
                  const isSelected = formData.surgicalHistory?.split(',').includes(procedure) || false;
                  return (
                    <label key={procedure} className="flex items-center p-3 rounded-lg hover:bg-blue-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentProcedures = formData.surgicalHistory?.split(',').filter(p => p.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('surgicalHistory', [...currentProcedures, procedure].join(','));
                          } else {
                            handleInputChange('surgicalHistory', currentProcedures.filter(p => p !== procedure).join(','));
                          }
                        }}
                        className="mr-3 rounded text-blue-600 focus:ring-blue-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{procedure}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📅 Ameliyat Detayları</label>
              <textarea
                value={formData.surgicalHistory || ''}
                onChange={(e) => handleInputChange('surgicalHistory', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Ameliyat tarihi, hastane, doktor, komplikasyonlar, sonuçlar, iyileşme süreci..."
              />
            </div>
          </div>
        </div>

        {/* İlaç Kullanımı */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Mevcut İlaçlar
                </h3>
                <p className="text-emerald-600 text-sm">Düzenli kullanılan ilaçlar ve dozları</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">💊 İlaç Kategorileri</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {medicationCategories.map((category) => {
                    const isSelected = formData.currentMedications?.split(',').includes(category) || false;
                    return (
                      <label key={category} className="flex items-center p-3 rounded-lg hover:bg-emerald-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentMedications = formData.currentMedications?.split(',').filter(m => m.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('currentMedications', [...currentMedications, category].join(','));
                            } else {
                              handleInputChange('currentMedications', currentMedications.filter(m => m !== category).join(','));
                            }
                          }}
                          className="mr-3 rounded text-emerald-600 focus:ring-emerald-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{category}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">📝 İlaç Detayları</label>
                <textarea
                  value={formData.currentMedications || ''}
                  onChange={(e) => handleInputChange('currentMedications', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium resize-none"
                  placeholder="İlaç adı, dozu, kullanım sıklığı, başlama tarihi, yan etkiler..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Aile Geçmişi
                </h3>
                <p className="text-amber-600 text-sm">Ailede görülen hastalıklar</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">👨‍👩‍👧‍👦 Aile Hastalık Geçmişi</label>
              <textarea
                value={formData.familyHistory || ''}
                onChange={(e) => handleInputChange('familyHistory', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                placeholder="Ailede görülen diyabet, kalp hastalığı, kanser, obezite, hipertansiyon, tiroid hastalığı, böbrek hastalığı, karaciğer hastalığı, psikiyatrik hastalıklar..."
              />
            </div>
          </div>
        </div>

        {/* Diyet Geçmişi ve Kilo Geçmişi */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  Diyet Geçmişi
                </h3>
                <p className="text-purple-600 text-sm">Önceki diyet deneyimleri</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">📋 Önceki Diyetler</label>
              <textarea
                value={formData.previousDiets || ''}
                onChange={(e) => handleInputChange('previousDiets', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                placeholder="Daha önce denediği diyetler, süreleri, başarı oranları, neden bıraktığı, yan etkiler..."
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Kilo Geçmişi
                </h3>
                <p className="text-cyan-600 text-sm">Kilo alma/verme geçmişi</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <label className="block text-sm font-semibold text-cyan-700 mb-3">⚖️ Kilo Değişim Geçmişi</label>
              <textarea
                value={formData.weightHistory || ''}
                onChange={(e) => handleInputChange('weightHistory', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                placeholder="En yüksek kilo, en düşük kilo, kilo alma/verme dönemleri, nedenleri, hızı..."
              />
            </div>
          </div>
        </div>

        {/* Kadın Sağlığı (Kadınlar için) */}
        {formData.gender === 'female' && (
          <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-8 rounded-2xl border-2 border-rose-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                  Kadın Sağlığı
                </h3>
                <p className="text-rose-600 text-sm">Kadın sağlığı ile ilgili bilgiler</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
                <label className="block text-sm font-semibold text-rose-700 mb-3">🤱 Gebelik Geçmişi</label>
                <textarea
                  value={formData.pregnancyHistory || ''}
                  onChange={(e) => handleInputChange('pregnancyHistory', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                  placeholder="Gebelik sayısı, doğum sayısı, düşük, gebelik diyabeti, preeklampsi..."
                />
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
                <label className="block text-sm font-semibold text-rose-700 mb-3">🩸 Menstrual Döngü</label>
                <textarea
                  value={formData.menstrualCycle || ''}
                  onChange={(e) => handleInputChange('menstrualCycle', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                  placeholder="Düzenli/düzensiz, süre, şiddet, PMS, menopoz durumu..."
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sağlık Özeti Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border-2 border-gray-200 shadow-xl sticky top-4">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700">Sağlık Özeti</h3>
              <p className="text-gray-500 text-xs">Hızlı değerlendirme</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🏥 Kronik Hastalık</h4>
              <div className="text-sm text-gray-600">
                {formData.chronicDiseases ? 
                  formData.chronicDiseases.split(',').length + ' hastalık' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">💊 İlaç Kullanımı</h4>
              <div className="text-sm text-gray-600">
                {formData.currentMedications ? 
                  formData.currentMedications.split(',').length + ' ilaç' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🔪 Ameliyat Geçmişi</h4>
              <div className="text-sm text-gray-600">
                {formData.surgicalHistory ? 
                  formData.surgicalHistory.split(',').length + ' ameliyat' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">⚡ Risk Faktörleri</h4>
              <div className="text-sm text-gray-600">
                {formData.chronicDiseases && formData.chronicDiseases.includes('Abdominal Obezite') ? 
                  'Metabolik sendrom riski' : 
                  'Düşük risk'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 