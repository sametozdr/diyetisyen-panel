import React, { useState } from 'react';
import { Utensils, Coffee, Droplets, Clock, ChefHat, ShoppingCart, Calendar, Heart, Zap, Users } from 'lucide-react';
import { SectionProps } from '../types/PatientFormTypes';

export const NutritionSection: React.FC<SectionProps> = ({ 
  formData, 
  handleInputChange 
}) => {
  const [activeDay, setActiveDay] = useState(1);

  const mealFrequencies = [
    '2 öğün/gün',
    '3 öğün/gün',
    '4 öğün/gün', 
    '5 öğün/gün',
    '6+ öğün/gün',
    'Düzensiz'
  ];

  const cookingSkillLevels = [
    'Hiç yemek yapmam',
    'Temel yemekler',
    'Orta seviye',
    'İyi seviye',
    'Çok iyi/Profesyonel'
  ];

  const waterIntakeOptions = [
    'Az (1-3 bardak/gün)',
    'Orta (4-6 bardak/gün)',
    'İyi (7-8 bardak/gün)',
    'Çok iyi (9+ bardak/gün)'
  ];

  const days = [
    { id: 1, label: '1. Gün', date: 'Örn: Pazartesi' },
    { id: 2, label: '2. Gün', date: 'Örn: Salı' },
    { id: 3, label: '3. Gün', date: 'Örn: Çarşamba' }
  ];

  const meals = [
    { key: 'Breakfast', label: 'Kahvaltı', icon: '🌅' },
    { key: 'Lunch', label: 'Öğle Yemeği', icon: '☀️' },
    { key: 'Dinner', label: 'Akşam Yemeği', icon: '🌙' },
    { key: 'Snacks', label: 'Ara Öğünler', icon: '🍎' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-3 space-y-8">
        {/* Beslenme Alışkanlıkları */}
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-violet-50 p-8 rounded-2xl border-2 border-indigo-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Beslenme Alışkanlıkları
              </h3>
              <p className="text-indigo-600 text-sm">Günlük beslenme rutini ve tercihleri</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">⏰ Öğün Sıklığı</label>
              <select
                value={formData.mealFrequency || ''}
                onChange={(e) => handleInputChange('mealFrequency', e.target.value)}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {mealFrequencies.map((freq) => (
                  <option key={freq} value={freq}>{freq}</option>
                ))}
              </select>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">👨‍🍳 Yemek Yapma Becerisi</label>
              <select
                value={formData.cookingSkills || ''}
                onChange={(e) => handleInputChange('cookingSkills', e.target.value)}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {cookingSkillLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">💧 Günlük Su Tüketimi</label>
              <select
                value={formData.waterIntake || ''}
                onChange={(e) => handleInputChange('waterIntake', e.target.value)}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                {waterIntakeOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100">
              <label className="block text-sm font-semibold text-indigo-700 mb-3">🍽️ Dışarıda Yemek Sıklığı</label>
              <select
                value={formData.eatingOutFrequency || ''}
                onChange={(e) => handleInputChange('eatingOutFrequency', e.target.value)}
                className="w-full px-4 py-4 border-2 border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-lg font-medium"
              >
                <option value="">Seçiniz</option>
                <option value="never">Hiç</option>
                <option value="rarely">Nadir (ayda 1-2)</option>
                <option value="sometimes">Bazen (haftada 1-2)</option>
                <option value="often">Sık (haftada 3-4)</option>
                <option value="daily">Her gün</option>
              </select>
            </div>
          </div>
        </div>

        {/* İçecek ve Atıştırma Alışkanlıkları */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 rounded-2xl border-2 border-emerald-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  İçecek Alışkanlıkları
                </h3>
                <p className="text-emerald-600 text-sm">Alkol, kafein ve diğer içecek tüketimi</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">🍷 Alkol Tüketimi</label>
                <select
                  value={formData.alcoholConsumption || ''}
                  onChange={(e) => handleInputChange('alcoholConsumption', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                >
                  <option value="">Seçiniz</option>
                  <option value="none">Hiç tüketmem</option>
                  <option value="rare">Nadir (ayda 1-2)</option>
                  <option value="moderate">Orta (haftada 1-3)</option>
                  <option value="frequent">Sık (haftada 4+)</option>
                  <option value="daily">Her gün</option>
                </select>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-emerald-100">
                <label className="block text-sm font-semibold text-emerald-700 mb-3">☕ Kafein Tüketimi (fincan/gün)</label>
                <input
                  type="number"
                  value={formData.caffeineIntake || ''}
                  onChange={(e) => handleInputChange('caffeineIntake', e.target.value)}
                  className="w-full px-4 py-4 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-lg font-medium"
                  placeholder="Kahve, çay, enerji içeceği"
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-2 border-amber-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Atıştırma Alışkanlıkları
                </h3>
                <p className="text-amber-600 text-sm">Ara öğün ve gece yeme alışkanlıkları</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <label className="block text-sm font-semibold text-amber-700 mb-3">🍎 Atıştırma Detayları</label>
              <textarea
                value={formData.snackingHabits || ''}
                onChange={(e) => handleInputChange('snackingHabits', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all text-lg font-medium resize-none"
                placeholder="Ne zaman, neler atıştırırsınız? Gece yeme, stresli anlar..."
              />
            </div>
          </div>
        </div>

        {/* Besin Kısıtlamaları ve Tercihleri */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 p-8 rounded-2xl border-2 border-rose-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                  Besin Kısıtlamaları
                </h3>
                <p className="text-rose-600 text-sm">Alerji, intolerans ve diyet kısıtlamaları</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
                <label className="block text-sm font-semibold text-rose-700 mb-3">🚨 Besin Alerjileri</label>
                <textarea
                  value={formData.allergies || ''}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                  placeholder="Fındık, süt, yumurta, deniz ürünleri..."
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md border border-rose-100">
                <label className="block text-sm font-semibold text-rose-700 mb-3">⚠️ Besin İntoleransları</label>
                <textarea
                  value={formData.foodIntolerances || ''}
                  onChange={(e) => handleInputChange('foodIntolerances', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-4 border-2 border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all text-lg font-medium resize-none"
                  placeholder="Laktoz, gluten, fruktoz intoleransı..."
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-8 rounded-2xl border-2 border-green-100 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Besin Tercihleri
                </h3>
                <p className="text-green-600 text-sm">Sevilen ve sevilmeyen besinler</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-green-100">
              <label className="block text-sm font-semibold text-green-700 mb-3">❤️ Besin Tercihleri</label>
              <textarea
                value={formData.foodPreferences || ''}
                onChange={(e) => handleInputChange('foodPreferences', e.target.value)}
                rows={4}
                className="w-full px-4 py-4 border-2 border-green-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-lg font-medium resize-none"
                placeholder="Sevdiğiniz ve sevmediğiniz besinler, mutfak kültürü..."
              />
            </div>
          </div>
        </div>

        {/* 3 Günlük Besin Kaydı */}
        <div className="bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 p-8 rounded-2xl border-2 border-purple-100 shadow-xl">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center shadow-lg mr-4">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                3 Günlük Besin Kaydı
              </h3>
              <p className="text-purple-600 text-sm">Tipik beslenme alışkanlıklarının detaylı analizi</p>
            </div>
          </div>

          {/* Gün Seçimi */}
          <div className="flex gap-2 mb-6">
            {days.map((day) => (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeDay === day.id
                    ? 'bg-gradient-to-r from-purple-500 to-violet-500 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-purple-50 border border-purple-200'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>

          {/* Günlük Besin Kaydı */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {meals.map((meal) => (
              <div key={meal.key} className="bg-white p-6 rounded-xl shadow-md border border-purple-100">
                <label className="block text-sm font-semibold text-purple-700 mb-3">
                  {meal.icon} {meal.label}
                </label>
                <textarea
                  value={formData[`day${activeDay}${meal.key}` as keyof typeof formData] as string || ''}
                  onChange={(e) => handleInputChange(`day${activeDay}${meal.key}`, e.target.value)}
                  rows={4}
                  className="w-full px-4 py-4 border-2 border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-lg font-medium resize-none"
                  placeholder={`${meal.label} için tüketilen besinler...`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-indigo-50 to-purple-100 p-6 rounded-2xl border-2 border-indigo-200 sticky top-6 shadow-xl">
          <h4 className="font-bold text-gray-800 mb-4 flex items-center">
            <Utensils className="w-6 h-6 mr-3 text-indigo-600" />
            Beslenme Değerlendirmesi
          </h4>
          
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">İlerleme:</span>
              <span className="font-bold text-indigo-600 text-lg">6/13</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
              <div className="bg-gradient-to-r from-indigo-400 to-purple-500 h-3 rounded-full transition-all duration-500" style={{width: '46.2%'}}></div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span className="text-xs text-gray-600">Beslenme alışkanlıkları analizi</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-gray-600">İçecek tüketimi metabolik sağlık için</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-xs text-gray-600">3 günlük kayıt beslenme profili için</span>
              </div>
            </div>
            
            <div className="mt-6 p-3 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg">
              <p className="text-gray-600 text-xs leading-relaxed">
                🎯 <strong>İpucu:</strong> 3 günlük besin kaydı tipik beslenme alışkanlıklarını yansıtmalıdır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 