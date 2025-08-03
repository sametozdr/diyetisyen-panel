import React from 'react';
import { AlertTriangle, Shield, Zap, Heart, Eye, Droplets, Coffee, Leaf, Pill, Clock, Thermometer } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const AllergiesSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const foodAllergies = [
    'Süt ve süt ürünleri (Laktoz)',
    'Süt ve süt ürünleri (Kazein)',
    'Yumurta (Beyazı)',
    'Yumurta (Sarısı)',
    'Fındık (Ceviz)',
    'Fındık (Badem)',
    'Fındık (Fıstık)',
    'Fındık (Antep fıstığı)',
    'Fındık (Kaju)',
    'Soya',
    'Buğday/Gluten',
    'Çavdar',
    'Arpa',
    'Yulaf',
    'Balık (Ton balığı)',
    'Balık (Somon)',
    'Balık (Hamsi)',
    'Kabuklu deniz ürünleri (Karides)',
    'Kabuklu deniz ürünleri (Midye)',
    'Kabuklu deniz ürünleri (İstiridye)',
    'Sülfitler',
    'Monosodyum glutamat (MSG)',
    'Tartrazin (E102)',
    'Sülfitler (E220-E228)',
    'Nitratlar (E249-E252)',
    'Benzoatlar (E210-E219)',
    'Diğer'
  ];

  const foodIntolerances = [
    'Laktoz intoleransı',
    'Fruktoz intoleransı',
    'Sorbitol intoleransı',
    'Histamin intoleransı',
    'Gluten hassasiyeti (Çölyak olmayan)',
    'FODMAP hassasiyeti',
    'Kafein hassasiyeti',
    'Alkol intoleransı',
    'Sülfit hassasiyeti',
    'Tatlandırıcı hassasiyeti',
    'Diğer'
  ];

  const environmentalAllergies = [
    'Polen (Ağaç)',
    'Polen (Çimen)',
    'Polen (Yabani ot)',
    'Toz akarları',
    'Küf',
    'Hayvan tüyü (Kedi)',
    'Hayvan tüyü (Köpek)',
    'Hayvan tüyü (Kuş)',
    'Lateks',
    'Arı/böcek sokması',
    'Güneş alerjisi',
    'Soğuk alerjisi',
    'Su alerjisi',
    'Diğer'
  ];

  const medicationAllergies = [
    'Penicillin',
    'Amoksisilin',
    'Sefalosporinler',
    'Sulfa ilaçları',
    'Aspirin/NSAID',
    'İbuprofen',
    'Parasetamol',
    'Kodein',
    'Morfine',
    'İnsülin',
    'Kontrast maddeler',
    'Lokal anestezikler',
    'Diğer'
  ];

  const allergySeverities = [
    'Hafif (Kaşıntı, hafif döküntü)',
    'Orta (Şişlik, nefes darlığı)',
    'Şiddetli (Anafilaksi)',
    'Bilinmiyor'
  ];

  const reactionTypes = [
    'Deri reaksiyonu (Kurdeşen)',
    'Deri reaksiyonu (Egzama)',
    'Solunum (Burun akıntısı)',
    'Solunum (Astım)',
    'Gastrointestinal (Bulantı)',
    'Gastrointestinal (İshal)',
    'Gastrointestinal (Karın ağrısı)',
    'Kardiyovasküler (Düşük tansiyon)',
    'Nörolojik (Baş ağrısı)',
    'Anafilaktik şok',
    'Diğer'
  ];

  const crossReactivityGroups = [
    'Lateks-Muz-Avokado',
    'Polen-Meyve (Oral alerji sendromu)',
    'Süt-Keçi sütü',
    'Yumurta-Kümes hayvanları',
    'Balık-Diğer balıklar',
    'Kabuklu deniz ürünleri-Diğer deniz ürünleri',
    'Fındık-Diğer fındık türleri',
    'Buğday-Çavdar-Arpa',
    'Diğer'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Besin Alerjileri */}
        <div className="bg-gradient-to-br from-red-50 via-rose-50 to-pink-50 p-8 rounded-2xl border-2 border-red-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                Besin Alerjileri
              </h3>
              <p className="text-red-600 text-sm">Besin alerjileri ve intoleransları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
              <label className="block text-sm font-semibold text-red-700 mb-3">🚨 Besin Alerjileri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {foodAllergies.map((allergy) => {
                  const isSelected = formData.allergies?.split(',').includes(allergy) || false;
                  return (
                    <label key={allergy} className="flex items-center p-3 rounded-lg hover:bg-red-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentAllergies = formData.allergies?.split(',').filter(a => a.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('allergies', [...currentAllergies, allergy].join(','));
                          } else {
                            handleInputChange('allergies', currentAllergies.filter(a => a !== allergy).join(','));
                          }
                        }}
                        className="mr-3 rounded text-red-600 focus:ring-red-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{allergy}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-red-100">
              <label className="block text-sm font-semibold text-red-700 mb-3">📋 Alerji Detayları</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-red-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all text-lg font-medium resize-none"
                placeholder="Alerji belirtileri, şiddeti, teşhis tarihi, reaksiyon süresi, tetikleyici miktar..."
              />
            </div>
          </div>
        </div>

        {/* Besin İntoleransları */}
        <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8 rounded-2xl border-2 border-orange-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Thermometer className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Besin İntoleransları
              </h3>
              <p className="text-orange-600 text-sm">Besin hassasiyetleri ve intoleransları</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">⚠️ Besin İntoleransları</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {foodIntolerances.map((intolerance) => {
                  const isSelected = formData.allergies?.split(',').includes(intolerance) || false;
                  return (
                    <label key={intolerance} className="flex items-center p-3 rounded-lg hover:bg-orange-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentIntolerances = formData.allergies?.split(',').filter(i => i.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('allergies', [...currentIntolerances, intolerance].join(','));
                          } else {
                            handleInputChange('allergies', currentIntolerances.filter(i => i !== intolerance).join(','));
                          }
                        }}
                        className="mr-3 rounded text-orange-600 focus:ring-orange-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{intolerance}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-orange-100">
              <label className="block text-sm font-semibold text-orange-700 mb-3">📊 İntolerans Belirtileri</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all text-lg font-medium resize-none"
                placeholder="Belirtiler, şiddeti, başlama süresi, geçme süresi, tetikleyici miktar..."
              />
            </div>
          </div>
        </div>

        {/* Çevresel Alerjiler */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Çevresel Alerjiler
              </h3>
              <p className="text-blue-600 text-sm">Polen, toz, hayvan tüyü vb. alerjiler</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">🌿 Çevresel Alerjiler</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {environmentalAllergies.map((allergy) => {
                  const isSelected = formData.allergies?.split(',').includes(allergy) || false;
                  return (
                    <label key={allergy} className="flex items-center p-3 rounded-lg hover:bg-blue-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentAllergies = formData.allergies?.split(',').filter(a => a.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('allergies', [...currentAllergies, allergy].join(','));
                          } else {
                            handleInputChange('allergies', currentAllergies.filter(a => a !== allergy).join(','));
                          }
                        }}
                        className="mr-3 rounded text-blue-600 focus:ring-blue-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{allergy}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📅 Mevsimsel Alerjiler</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Hangi mevsimlerde, hangi belirtiler, tedavi yöntemleri, etkilenen aktiviteler..."
              />
            </div>
          </div>
        </div>

        {/* İlaç Alerjileri ve Reaksiyon Türleri */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  İlaç Alerjileri
                </h3>
                <p className="text-purple-600 text-sm">İlaç alerjileri ve reaksiyonları</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">💊 İlaç Alerjileri</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {medicationAllergies.map((allergy) => {
                    const isSelected = formData.allergies?.split(',').includes(allergy) || false;
                    return (
                      <label key={allergy} className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentAllergies = formData.allergies?.split(',').filter(a => a.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('allergies', [...currentAllergies, allergy].join(','));
                            } else {
                              handleInputChange('allergies', currentAllergies.filter(a => a !== allergy).join(','));
                            }
                          }}
                          className="mr-3 rounded text-purple-600 focus:ring-purple-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{allergy}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">⚠️ İlaç Reaksiyonları</label>
                <textarea
                  value={formData.allergies || ''}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder="İlaç adı, reaksiyon türü, şiddeti, tarihi, tedavi..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Reaksiyon Türleri
                </h3>
                <p className="text-emerald-600 text-sm">Alerji reaksiyon türleri ve şiddeti</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🩺 Reaksiyon Türleri</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {reactionTypes.map((reaction) => {
                    const isSelected = formData.allergies?.split(',').includes(reaction) || false;
                    return (
                      <label key={reaction} className="flex items-center p-3 rounded-lg hover:bg-emerald-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentReactions = formData.allergies?.split(',').filter(r => r.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('allergies', [...currentReactions, reaction].join(','));
                            } else {
                              handleInputChange('allergies', currentReactions.filter(r => r !== reaction).join(','));
                            }
                          }}
                          className="mr-3 rounded text-emerald-600 focus:ring-emerald-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{reaction}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🩺 Alerji Şiddeti</label>
                <select
                  value={formData.allergies || ''}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {allergySeverities.map((severity) => (
                    <option key={severity} value={severity}>{severity}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Çapraz Reaktivite ve Beslenme Kısıtlamaları */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 p-8 rounded-2xl border-2 border-pink-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Çapraz Reaktivite
                </h3>
                <p className="text-pink-600 text-sm">Çapraz reaktivite grupları</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-pink-100">
              <label className="block text-sm font-semibold text-pink-700 mb-3">🔄 Çapraz Reaktivite Grupları</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {crossReactivityGroups.map((group) => {
                  const isSelected = formData.allergies?.split(',').includes(group) || false;
                  return (
                    <label key={group} className="flex items-center p-3 rounded-lg hover:bg-pink-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentGroups = formData.allergies?.split(',').filter(g => g.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('allergies', [...currentGroups, group].join(','));
                          } else {
                            handleInputChange('allergies', currentGroups.filter(g => g !== group).join(','));
                          }
                        }}
                        className="mr-3 rounded text-pink-600 focus:ring-pink-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{group}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Beslenme Kısıtlamaları
                </h3>
                <p className="text-amber-600 text-sm">Beslenme planı için kısıtlamalar</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">🚫 Beslenme Kısıtlamaları</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                placeholder="Kaçınılması gereken besinler, alternatif besinler, özel diyet gereksinimleri, beslenme planı notları..."
              />
            </div>
          </div>
        </div>

        {/* Alerji Yönetimi ve Tedavi */}
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-violet-50 p-8 rounded-2xl border-2 border-indigo-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Alerji Yönetimi
              </h3>
              <p className="text-indigo-600 text-sm">Alerji tedavisi ve önlemler</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">💉 Tedavi Yöntemleri</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium resize-none"
                placeholder="Kullanılan ilaçlar, immünoterapi, acil durum planı, epinefrin oto-enjektör..."
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">🛡️ Önlemler ve Uyarılar</label>
              <textarea
                value={formData.allergies || ''}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium resize-none"
                placeholder="Alerjenlerden kaçınma yöntemleri, okul/iş uyarıları, acil durum iletişim bilgileri..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Alerji Özeti Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border-2 border-gray-200 shadow-xl sticky top-4">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700">Alerji Özeti</h3>
              <p className="text-gray-500 text-xs">Hızlı değerlendirme</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🚨 Besin Alerjisi</h4>
              <div className="text-sm text-gray-600">
                {formData.allergies && formData.allergies.includes('Süt') ? 
                  'Süt alerjisi var' : 
                  formData.allergies && formData.allergies.includes('Gluten') ? 
                  'Gluten alerjisi var' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">⚠️ İntolerans</h4>
              <div className="text-sm text-gray-600">
                {formData.allergies && formData.allergies.includes('Laktoz') ? 
                  'Laktoz intoleransı' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🌿 Çevresel</h4>
              <div className="text-sm text-gray-600">
                {formData.allergies && formData.allergies.includes('Polen') ? 
                  'Polen alerjisi' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">💊 İlaç Alerjisi</h4>
              <div className="text-sm text-gray-600">
                {formData.allergies && formData.allergies.includes('Penicillin') ? 
                  'Penicillin alerjisi' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🩺 Risk Seviyesi</h4>
              <div className="text-sm text-gray-600">
                {formData.allergies && formData.allergies.includes('Anafilaksi') ? 
                  'Yüksek risk' : 
                  formData.allergies && formData.allergies.includes('Hafif') ? 
                  'Düşük risk' : 
                  'Orta risk'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 