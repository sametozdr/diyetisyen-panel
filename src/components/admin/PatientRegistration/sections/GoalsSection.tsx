import React from 'react';
import { Target, Scale, Heart, Clock, Trophy, Star, TrendingUp, Calendar, Users, Zap, Leaf, Activity } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const GoalsSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const primaryGoals = [
    'Kilo verme',
    'Kilo alma',
    'Kilo koruma',
    'Kas kütlesi artırma',
    'Vücut yağ oranını azaltma',
    'Kan şekerini düzenleme',
    'Kolesterol seviyelerini iyileştirme',
    'Tansiyonu düzenleme',
    'Enerji seviyesini artırma',
    'Sindirim sağlığını iyileştirme',
    'Uyku kalitesini artırma',
    'Stres yönetimi',
    'Genel sağlığı iyileştirme',
    'Spor performansını artırma',
    'Hamilelik öncesi hazırlık',
    'Hamilelik sırasında beslenme',
    'Emzirme dönemi beslenme',
    'Yaşlılık beslenmesi',
    'Hastalık sonrası toparlanma',
    'Diğer'
  ];

  const timeFrames = [
    '1 hafta',
    '2 hafta',
    '1 ay',
    '3 ay',
    '6 ay',
    '1 yıl',
    'Uzun vadeli (1+ yıl)',
    'Belirsiz'
  ];

  const motivationFactors = [
    'Sağlık nedenleri',
    'Görünüm iyileştirme',
    'Kendine güven artırma',
    'Aile için',
    'Spor performansı',
    'Doktor tavsiyesi',
    'Sosyal baskı',
    'Kişisel hedef',
    'Yaşam kalitesi',
    'Uzun ömür',
    'Hastalık önleme',
    'Diğer'
  ];

  const successMeasures = [
    'Kilo değişimi',
    'Vücut ölçüleri',
    'Kan değerleri',
    'Enerji seviyesi',
    'Uyku kalitesi',
    'Stres seviyesi',
    'Fiziksel aktivite',
    'Beslenme alışkanlıkları',
    'Genel sağlık durumu',
    'Yaşam kalitesi',
    'Kendine güven',
    'Diğer'
  ];

  const previousAttempts = [
    'Hiç denemedim',
    '1-2 kez denedim',
    '3-5 kez denedim',
    '5+ kez denedim',
    'Sürekli deniyorum',
    'Başarılı oldum ama geri aldım',
    'Kısmen başarılı oldum',
    'Hiç başarılı olamadım'
  ];

  const supportSystems = [
    'Aile desteği',
    'Arkadaş desteği',
    'Diyetisyen desteği',
    'Doktor desteği',
    'Spor antrenörü',
    'Online topluluk',
    'Mobil uygulama',
    'Günlük takip',
    'Hedef arkadaşı',
    'Profesyonel koç',
    'Hiç destek yok',
    'Diğer'
  ];

  const lifestyleGoals = [
    'Düzenli egzersiz',
    'Düzenli uyku',
    'Stres yönetimi',
    'Su tüketimini artırma',
    'Sigara bırakma',
    'Alkol tüketimini azaltma',
    'Düzenli öğün saatleri',
    'Ev yemeklerine geçiş',
    'Fast food azaltma',
    'Şeker tüketimini azaltma',
    'Tuz tüketimini azaltma',
    'Sebze-meyve tüketimini artırma',
    'Protein tüketimini artırma',
    'Karbonhidrat tüketimini azaltma',
    'Yağ tüketimini azaltma',
    'Diğer'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Ana Hedefler */}
        <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-8 rounded-2xl border-2 border-rose-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Ana Hedefler
              </h3>
              <p className="text-rose-600 text-sm">Birincil ve ikincil hedefler</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
              <label className="block text-sm font-semibold text-rose-700 mb-3">🎯 Birincil Hedef</label>
              <select
                value={formData.primaryGoal || ''}
                onChange={(e) => handleInputChange('primaryGoal', e.target.value)}
                className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {primaryGoals.map((goal) => (
                  <option key={goal} value={goal}>{goal}</option>
                ))}
              </select>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
              <label className="block text-sm font-semibold text-rose-700 mb-3">📅 Hedef Süresi</label>
              <select
                value={formData.timeframe || ''}
                onChange={(e) => handleInputChange('timeframe', e.target.value)}
                className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {timeFrames.map((timeframe) => (
                  <option key={timeframe} value={timeframe}>{timeframe}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
              <label className="block text-sm font-semibold text-rose-700 mb-3">📝 Spesifik Hedefler</label>
              <textarea
                value={formData.specificGoals || ''}
                onChange={(e) => handleInputChange('specificGoals', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                placeholder="Detaylı hedefler, ölçülebilir hedefler, kısa ve uzun vadeli hedefler..."
              />
            </div>
          </div>
        </div>

        {/* Kilo Hedefleri */}
        <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8 rounded-2xl border-2 border-blue-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Kilo Hedefleri
              </h3>
              <p className="text-blue-600 text-sm">Kilo ve vücut kompozisyonu hedefleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">⚖️ Hedef Kilo (kg)</label>
              <input
                type="number"
                step="0.1"
                value={formData.targetWeight || ''}
                onChange={(e) => handleInputChange('targetWeight', e.target.value)}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium"
                placeholder="Örn: 65.5"
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📊 Hedef BMI</label>
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {formData.targetWeight && formData.height ? 
                  ((parseFloat(formData.targetWeight) / Math.pow(parseFloat(formData.height) / 100, 2)).toFixed(1)) : 
                  '--'}
              </div>
              <div className="text-sm text-blue-500">
                {formData.targetWeight && formData.height ? 
                  (parseFloat(formData.targetWeight) / Math.pow(parseFloat(formData.height) / 100, 2) < 18.5 ? '⚠️ Zayıf' : 
                   parseFloat(formData.targetWeight) / Math.pow(parseFloat(formData.height) / 100, 2) < 25 ? '✅ Normal' :
                   parseFloat(formData.targetWeight) / Math.pow(parseFloat(formData.height) / 100, 2) < 30 ? '⚠️ Kilolu' : '🚨 Obez') : 
                  'Hedef kilo girildiğinde hesaplanır'}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-blue-100">
              <label className="block text-sm font-semibold text-blue-700 mb-3">📈 Kilo Değişim Hedefi</label>
              <textarea
                value={formData.targetWeight || ''}
                onChange={(e) => handleInputChange('targetWeight', e.target.value)}
                rows={3}
                className="w-full px-4 py-4 border-2 border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-lg font-medium resize-none"
                placeholder="Haftalık kilo hedefi, vücut yağ oranı hedefi, kas kütlesi hedefi..."
              />
            </div>
          </div>
        </div>

        {/* Motivasyon ve Destek */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-green-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Motivasyon Faktörleri
                </h3>
                <p className="text-green-600 text-sm">Hedeflere ulaşma motivasyonu</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
                <label className="block text-sm font-semibold text-green-700 mb-3">💪 Motivasyon Kaynakları</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {motivationFactors.map((factor) => {
                    const isSelected = formData.motivationFactors?.split(',').includes(factor) || false;
                    return (
                      <label key={factor} className="flex items-center p-3 rounded-lg hover:bg-green-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentFactors = formData.motivationFactors?.split(',').filter(f => f.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('motivationFactors', [...currentFactors, factor].join(','));
                            } else {
                              handleInputChange('motivationFactors', currentFactors.filter(f => f !== factor).join(','));
                            }
                          }}
                          className="mr-3 rounded text-green-600 focus:ring-green-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{factor}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
                <label className="block text-sm font-semibold text-green-700 mb-3">🎯 Başarı Ölçütleri</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {successMeasures.map((measure) => {
                    const isSelected = formData.successMeasures?.split(',').includes(measure) || false;
                    return (
                      <label key={measure} className="flex items-center p-3 rounded-lg hover:bg-green-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentMeasures = formData.successMeasures?.split(',').filter(m => m.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('successMeasures', [...currentMeasures, measure].join(','));
                            } else {
                              handleInputChange('successMeasures', currentMeasures.filter(m => m !== measure).join(','));
                            }
                          }}
                          className="mr-3 rounded text-green-600 focus:ring-green-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{measure}</span>
                      </label>
                    );
                  })}
                </div>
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
                  Destek Sistemi
                </h3>
                <p className="text-amber-600 text-sm">Hedeflere ulaşma desteği</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
                <label className="block text-sm font-semibold text-amber-700 mb-3">🤝 Destek Kaynakları</label>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {supportSystems.map((support) => {
                    const isSelected = formData.socialSupport?.split(',').includes(support) || false;
                    return (
                      <label key={support} className="flex items-center p-3 rounded-lg hover:bg-amber-50 transition-colors">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            const currentSupport = formData.socialSupport?.split(',').filter(s => s.trim()) || [];
                            if (e.target.checked) {
                              handleInputChange('socialSupport', [...currentSupport, support].join(','));
                            } else {
                              handleInputChange('socialSupport', currentSupport.filter(s => s !== support).join(','));
                            }
                          }}
                          className="mr-3 rounded text-amber-600 focus:ring-amber-500 w-5 h-5"
                        />
                        <span className="text-sm text-gray-700">{support}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
                <label className="block text-sm font-semibold text-amber-700 mb-3">📅 Önceki Denemeler</label>
                <select
                  value={formData.previousDietAttempts || ''}
                  onChange={(e) => handleInputChange('previousDietAttempts', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  {previousAttempts.map((attempt) => (
                    <option key={attempt} value={attempt}>{attempt}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Yaşam Tarzı Hedefleri */}
        <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                Yaşam Tarzı Hedefleri
              </h3>
              <p className="text-purple-600 text-sm">Beslenme ve yaşam tarzı değişiklikleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">🌱 Yaşam Tarzı Hedefleri</label>
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {lifestyleGoals.map((goal) => {
                  const isSelected = formData.specificGoals?.split(',').includes(goal) || false;
                  return (
                    <label key={goal} className="flex items-center p-3 rounded-lg hover:bg-purple-50 transition-colors">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const currentGoals = formData.specificGoals?.split(',').filter(g => g.trim()) || [];
                          if (e.target.checked) {
                            handleInputChange('specificGoals', [...currentGoals, goal].join(','));
                          } else {
                            handleInputChange('specificGoals', currentGoals.filter(g => g !== goal).join(','));
                          }
                        }}
                        className="mr-3 rounded text-purple-600 focus:ring-purple-500 w-5 h-5"
                      />
                      <span className="text-sm text-gray-700">{goal}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
              <label className="block text-sm font-semibold text-purple-700 mb-3">📝 Beklenen Sonuçlar</label>
              <textarea
                value={formData.expectedOutcomes || ''}
                onChange={(e) => handleInputChange('expectedOutcomes', e.target.value)}
                rows={6}
                className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                placeholder="Hedeflere ulaştığında beklenen sonuçlar, yaşam kalitesi değişiklikleri, sağlık iyileştirmeleri..."
              />
            </div>
          </div>
        </div>

        {/* İzleme ve Değerlendirme */}
        <div className="bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-cyan-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                İzleme ve Değerlendirme
              </h3>
              <p className="text-cyan-600 text-sm">Hedef takibi ve değerlendirme planı</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <label className="block text-sm font-semibold text-cyan-700 mb-3">📊 İzleme Yöntemleri</label>
              <textarea
                value={formData.successMeasures || ''}
                onChange={(e) => handleInputChange('successMeasures', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                placeholder="Kilo takibi, ölçüm takibi, günlük kayıt, fotoğraf, kan testleri..."
              />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-cyan-100">
              <label className="block text-sm font-semibold text-cyan-700 mb-3">🔄 Değerlendirme Sıklığı</label>
              <textarea
                value={formData.timeFrame || ''}
                onChange={(e) => handleInputChange('timeFrame', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-cyan-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all text-lg font-medium resize-none"
                placeholder="Haftalık, aylık kontroller, hedef revizyonu, başarı değerlendirmesi..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hedefler Özeti Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border-2 border-gray-200 shadow-xl sticky top-4">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center shadow-lg mr-3">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700">Hedefler Özeti</h3>
              <p className="text-gray-500 text-xs">Hızlı değerlendirme</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🎯 Ana Hedef</h4>
              <div className="text-sm text-gray-600">
                {formData.primaryGoal ? 
                  formData.primaryGoal : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">⚖️ Hedef Kilo</h4>
              <div className="text-sm text-gray-600">
                {formData.targetWeight ? 
                  formData.targetWeight + ' kg' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">📅 Süre</h4>
              <div className="text-sm text-gray-600">
                {formData.timeframe ? 
                  formData.timeframe : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">💪 Motivasyon</h4>
              <div className="text-sm text-gray-600">
                {formData.motivationFactors ? 
                  formData.motivationFactors.split(',').length + ' faktör' : 
                  'Belirtilmemiş'}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <h4 className="font-semibold text-gray-700 mb-2">🤝 Destek</h4>
              <div className="text-sm text-gray-600">
                {formData.socialSupport ? 
                  formData.socialSupport.split(',').length + ' kaynak' : 
                  'Belirtilmemiş'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 