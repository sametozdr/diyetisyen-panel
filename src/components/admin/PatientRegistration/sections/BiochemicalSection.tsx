import React from 'react';
import { TestTube2, Heart, Droplets, Brain, Shield, AlertCircle } from 'lucide-react';
import { PatientFormData } from '../types/PatientFormTypes';

interface BiochemicalSectionProps {
  formData: PatientFormData;
  handleInputChange: (field: string, value: string) => void;
}

export function BiochemicalSection({ formData, handleInputChange }: BiochemicalSectionProps) {
  const testCategories = [
    {
      title: "Lipid Profili",
      icon: Heart,
      color: "bg-red-50 border-red-200",
      tests: [
        { key: 'totalCholesterol', label: 'Total Kolesterol', unit: 'mg/dL', normal: '<200' },
        { key: 'ldlCholesterol', label: 'LDL Kolesterol', unit: 'mg/dL', normal: '<100' },
        { key: 'hdlCholesterol', label: 'HDL Kolesterol', unit: 'mg/dL', normal: '>40 (E), >50 (K)' },
        { key: 'triglycerides', label: 'Trigliserit', unit: 'mg/dL', normal: '<150' },
        { key: 'nonHdlCholesterol', label: 'Non-HDL Kolesterol', unit: 'mg/dL', normal: '<130' },
      ]
    },
    {
      title: "Kan Şekeri ve İnsülin",
      icon: Droplets,
      color: "bg-blue-50 border-blue-200",
      tests: [
        { key: 'fastingGlucose', label: 'Açlık Kan Şekeri', unit: 'mg/dL', normal: '70-100' },
        { key: 'hba1c', label: 'HbA1c', unit: '%', normal: '<5.7' },
        { key: 'fastingInsulin', label: 'Açlık İnsülin', unit: 'μIU/mL', normal: '2.6-24.9' },
        { key: 'homaIr', label: 'HOMA-IR', unit: '', normal: '<2.5' },
        { key: 'postprandialGlucose', label: 'Tokluk Kan Şekeri', unit: 'mg/dL', normal: '<140' },
      ]
    },
    {
      title: "Böbrek ve Karaciğer",
      icon: Shield,
      color: "bg-green-50 border-green-200",
      tests: [
        { key: 'urea', label: 'Üre', unit: 'mg/dL', normal: '15-40' },
        { key: 'creatinine', label: 'Kreatinin', unit: 'mg/dL', normal: '0.6-1.2' },
        { key: 'ast', label: 'AST (SGOT)', unit: 'U/L', normal: '5-40' },
        { key: 'alt', label: 'ALT (SGPT)', unit: 'U/L', normal: '7-56' },
        { key: 'ggt', label: 'GGT', unit: 'U/L', normal: '8-61' },
      ]
    },
    {
      title: "Vitamin ve Mineraller",
      icon: Brain,
      color: "bg-purple-50 border-purple-200",
      tests: [
        { key: 'vitaminD', label: 'Vitamin D', unit: 'ng/mL', normal: '30-100' },
        { key: 'vitaminB12', label: 'Vitamin B12', unit: 'pg/mL', normal: '200-900' },
        { key: 'folicAcid', label: 'Folik Asit', unit: 'ng/mL', normal: '3-17' },
        { key: 'iron', label: 'Demir', unit: 'μg/dL', normal: '60-170' },
        { key: 'ferritin', label: 'Ferritin', unit: 'ng/mL', normal: '15-150' },
        { key: 'zinc', label: 'Çinko', unit: 'μg/dL', normal: '70-120' },
        { key: 'magnesium', label: 'Magnezyum', unit: 'mg/dL', normal: '1.7-2.2' },
      ]
    },
    {
      title: "Tiroid Fonksiyonları",
      icon: TestTube2,
      color: "bg-indigo-50 border-indigo-200",
      tests: [
        { key: 'tsh', label: 'TSH', unit: 'mIU/L', normal: '0.4-4.0' },
        { key: 'freeT3', label: 'Serbest T3', unit: 'pg/mL', normal: '2.3-4.2' },
        { key: 'freeT4', label: 'Serbest T4', unit: 'ng/dL', normal: '0.8-1.8' },
        { key: 'antiTPO', label: 'Anti-TPO', unit: 'IU/mL', normal: '<35' },
      ]
    },
    {
      title: "İnflamasyon Belirteçleri",
      icon: AlertCircle,
      color: "bg-orange-50 border-orange-200",
      tests: [
        { key: 'crp', label: 'CRP', unit: 'mg/L', normal: '<3.0' },
        { key: 'esr', label: 'Sedimentasyon', unit: 'mm/saat', normal: '<20' },
        { key: 'homocysteine', label: 'Homosistein', unit: 'μmol/L', normal: '5-15' },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <TestTube2 className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">🧪 Biyokimyasal Test Sonuçları</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Danışanın kan test sonuçlarını girerek kapsamlı bir metabolik profil oluşturun
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {testCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.title} className={`border-2 rounded-2xl p-6 ${category.color}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.tests.map((test) => (
                  <div key={test.key} className="bg-white rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">
                        {test.label}
                      </label>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        Normal: {test.normal}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.01"
                        value={formData[test.key as keyof PatientFormData] || ''}
                        onChange={(e) => handleInputChange(test.key, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Değer girin"
                      />
                      <div className="flex items-center justify-center bg-gray-100 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 min-w-[60px]">
                        {test.unit}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Test Tarihi ve Notlar */}
      <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6">📅 Test Bilgileri</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Test Tarihi
            </label>
            <input
              type="date"
              value={formData.testDate || ''}
              onChange={(e) => handleInputChange('testDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Laboratuvar
            </label>
            <input
              type="text"
              value={formData.laboratoryName || ''}
              onChange={(e) => handleInputChange('laboratoryName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Laboratuvar adı"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Test Sonucu Notları
          </label>
          <textarea
            value={formData.testNotes || ''}
            onChange={(e) => handleInputChange('testNotes', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Test sonuçları ile ilgili özel notlar, doktor önerileri veya dikkat edilmesi gereken durumlar..."
          />
        </div>
      </div>

      {/* Bilgilendirme */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-amber-800 mb-1">Önemli Bilgi</h4>
            <p className="text-amber-700 text-sm">
              Test sonuçları sadece kayıt amaçlıdır. Tıbbi yorumlama ve tedavi planlaması 
              mutlaka uzman hekim tarafından yapılmalıdır. Normal değer aralıkları laboratuvara 
              göre değişiklik gösterebilir.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 