'use client'

import { useState, useEffect } from 'react'
import { FileText, Scale, Save, X, User, Activity, BarChart3, Droplets, Utensils, Heart, Clock, AlertTriangle, Info, CheckCircle, TrendingUp } from 'lucide-react'

interface PatientDataEntryProps {
  patient: any
  isOpen: boolean
  onClose: () => void
  onSave: (data: any) => void
}

export default function PatientDataEntry({ patient, isOpen, onClose, onSave }: PatientDataEntryProps) {
  const [activeTab, setActiveTab] = useState('visit')
  const [loading, setLoading] = useState(false)
  const [patientHistory, setPatientHistory] = useState<any[]>([])
  
  const [visitData, setVisitData] = useState({
    visitType: 'routine',
    duration: '',
    patientComplaint: '',
    complaintChanged: false,
    generalAssessment: '',
    recommendations: '',
    nextSteps: '',
    clinicalNotes: '',
    patientMotivation: '5',
    complianceLevel: '5',
    overallProgress: '',
    nextAppointmentDate: ''
  })
  
  const [anthropometricData, setAnthropometricData] = useState({
    height: '',
    weight: '',
    waistCircumference: '',
    hipCircumference: '',
    neckCircumference: '',
    armCircumference: '',
    notes: ''
  })

  const [tanitaData, setTanitaData] = useState({
    bodyFatPercentage: '',
    muscleMass: '',
    bodyWaterPercentage: '',
    bmr: '',
    visceralFatLevel: '',
    subcutaneousFat: '',
    proteinPercentage: '',
    mineralPercentage: '',
    bodyAge: '',
    metabolicAge: '',
    notes: '',
    // Basitleştirilmiş anatomik bölge verileri - sadece ana bölgeler
    bodyRegions: {
      leftArm: { fat: '', muscle: '' },
      rightArm: { fat: '', muscle: '' },
      abdomen: { fat: '', muscle: '' },
      leftLeg: { fat: '', muscle: '' },
      rightLeg: { fat: '', muscle: '' }
    }
  })

  const [biochemicalData, setBiochemicalData] = useState({
    glucose: '',
    hba1c: '',
    totalCholesterol: '',
    ldlCholesterol: '',
    hdlCholesterol: '',
    triglycerides: '',
    tsh: '',
    vitaminD: '',
    vitaminB12: '',
    ferritin: '',
    creatinine: '',
    alt: '',
    ast: '',
    notes: ''
  })

  const [nutritionData, setNutritionData] = useState({
    dailyCalories: '',
    proteinIntake: '',
    carbIntake: '',
    fatIntake: '',
    fiberIntake: '',
    waterIntake: '',
    mealCount: '',
    snackCount: '',
    fastingHours: '',
    dietType: '',
    supplementsUsed: '',
    notes: ''
  })

  const [activityData, setActivityData] = useState({
    exerciseType: '',
    exerciseFrequency: '',
    exerciseDuration: '',
    dailySteps: '',
    sleepHours: '',
    stressLevel: '',
    physicalActivityLevel: '',
    notes: ''
  })

  // 🔥 Hasta geçmişini yükle
  useEffect(() => {
    if (isOpen && patient?.id) {
      loadPatientHistory()
    }
  }, [isOpen, patient?.id])

  const loadPatientHistory = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/patients/measurements?patientId=${patient.id}&limit=5`)
      const result = await response.json()
      
      if (result.success) {
        setPatientHistory(result.data || [])
        // Son ziyaret verilerini otomatik doldur
        autoFillFromHistory(result.data || [])
      }
    } catch (error) {
      console.error('Error loading patient history:', error)
    } finally {
      setLoading(false)
    }
  }

  // 🤖 Geçmişten otomatik doldurma
  const autoFillFromHistory = (history: any[]) => {
    if (history.length === 0) return

    const lastVisit = history[0]
    
    // Son ölçümleri otomatik doldur (değişmeyen veriler)
    if (lastVisit.measurements?.anthropometric?.height) {
      setAnthropometricData(prev => ({
        ...prev,
        height: lastVisit.measurements.anthropometric.height.toString()
      }))
    }

    // Ziyaret türüne göre önceki şikayeti göster
    if (lastVisit.visitInfo?.complaint) {
      setVisitData(prev => ({
        ...prev,
        patientComplaint: lastVisit.visitInfo.complaint
      }))
    }
  }

  // 🎯 Ziyaret türü değiştiğinde form alanlarını güncelle
  const handleVisitTypeChange = (newType: string) => {
    setVisitData(prev => ({ ...prev, visitType: newType }))
    
    // Ziyaret türüne göre özel ayarlar
    switch (newType) {
      case 'initial':
        // İlk görüşmede şikayet mutlaka girilmeli
        setVisitData(prev => ({ 
          ...prev, 
          patientComplaint: '',
          complaintChanged: false 
        }))
        break
      case 'routine':
        // Rutin kontrolde önceki şikayeti hatırlat
        if (patientHistory.length > 0) {
          const lastComplaint = patientHistory[0]?.visitInfo?.complaint
          if (lastComplaint) {
            setVisitData(prev => ({ 
              ...prev, 
              patientComplaint: lastComplaint 
            }))
          }
        }
        break
      case 'followup':
        // Takip ziyaretinde özel notlar
        break
      case 'emergency':
        // Acil durumda hızlı giriş
        break
    }
  }

  // 📊 Şikayet değişim takibi
  const getComplaintHistory = () => {
    return patientHistory
      .filter(visit => visit.visitInfo?.complaint)
      .map(visit => ({
        date: new Date(visit.visitDate).toLocaleDateString('tr-TR'),
        complaint: visit.visitInfo.complaint,
        isNew: false
      }))
  }

  // 🎨 Ziyaret türüne göre dinamik form alanları
  const getVisitSpecificFields = () => {
    switch (visitData.visitType) {
      case 'initial':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                <User className="w-4 h-4 mr-2" />
                İlk Görüşme - Detaylı Anamnez
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Başvuru Sebebi ve Ana Şikayet *
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={visitData.patientComplaint}
                    onChange={(e) => setVisitData(prev => ({ ...prev, patientComplaint: e.target.value }))}
                                          placeholder="Danışanın neden geldiğini ve ana şikayetini detaylı yazın..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Beklentiler</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                          placeholder="Danışanın tedaviden beklentileri..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tıbbi Geçmiş</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Geçirilmiş hastalıklar, ameliyatlar, kronik durumlar..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Yaşam Tarzı Değerlendirmesi</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Beslenme alışkanlıkları, fiziksel aktivite, uyku düzeni..."
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 'routine':
        return (
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Rutin Kontrol
              </h4>
              
              {/* Şikayet Takibi */}
              {getComplaintHistory().length > 0 && (
                <div className="mb-4 p-3 bg-white rounded border">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Önceki Şikayetler:</h5>
                  <div className="space-y-1">
                    {getComplaintHistory().slice(0, 2).map((item, index) => (
                      <div key={index} className="text-xs text-gray-600 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        <span className="font-medium">{item.date}:</span>
                        <span className="ml-1">{item.complaint}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mevcut Şikayet
                  </label>
                  <div className="flex items-center space-x-2 mb-2">
                    <input
                      type="checkbox"
                      id="complaintChanged"
                      checked={visitData.complaintChanged}
                      onChange={(e) => setVisitData(prev => ({ ...prev, complaintChanged: e.target.checked }))}
                      className="rounded"
                    />
                    <label htmlFor="complaintChanged" className="text-sm text-gray-600">
                      Şikayet değişti
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={visitData.patientComplaint}
                    onChange={(e) => setVisitData(prev => ({ ...prev, patientComplaint: e.target.value }))}
                    placeholder={visitData.complaintChanged ? "Yeni şikayeti yazın..." : "Mevcut şikayet durumu..."}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Son Dönem Gelişmeler</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Son ziyaretten bu yana yaşanan değişiklikler..."
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 'followup':
        return (
          <div className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h4 className="font-semibold text-yellow-900 mb-2 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Takip Ziyareti
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Takip Edilen Özel Durumlar</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Özel olarak takip edilen sağlık durumları..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">İlerleme Raporu</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Takip edilen konulardaki ilerleme durumu..."
                  />
                </div>
              </div>
            </div>
          </div>
        )

      case 'emergency':
        return (
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-900 mb-2 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Acil Durum Ziyareti
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Acil Durum Detayları *
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    value={visitData.patientComplaint}
                    onChange={(e) => setVisitData(prev => ({ ...prev, patientComplaint: e.target.value }))}
                    placeholder="Acil durumun detaylı açıklaması..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Yapılan Müdahaleler</label>
                  <textarea
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Acil duruma yönelik yapılan müdahaleler..."
                  />
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const tabs = [
    { id: 'visit', label: 'Ziyaret', icon: User },
    { id: 'anthropometric', label: 'Ölçümler', icon: Scale },
    { id: 'biochemical', label: 'Kan Değerleri', icon: Droplets },
    { id: 'tanita', label: 'Tanita Analizi', icon: BarChart3 },
    { id: 'activity', label: 'Aktivite', icon: Activity },
    { id: 'nutrition', label: 'Beslenme', icon: Utensils },
    { id: 'notes', label: 'Notlar', icon: FileText }
  ]

  const handleSave = async () => {
    try {
      setLoading(true)
      
      const requestData = {
        patientId: patient.id,
        visit: visitData,
        anthropometric: anthropometricData,
        tanita: tanitaData,
        biochemical: biochemicalData,
        nutrition: nutritionData,
        activity: activityData
      }

      const response = await fetch('/api/patients/measurements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      })

      const result = await response.json()

      if (result.success) {
        alert('Veriler başarıyla kaydedildi!')
        onClose()
        if (onSave) onSave(result.data)
      } else {
        throw new Error(result.error || 'Kayıt sırasında hata oluştu')
      }
    } catch (error) {
      console.error('Error saving data:', error)
      alert('Kayıt sırasında hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        
        <div className="p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">🧠 Akıllı Veri Girişi</h2>
              <p className="text-gray-600">{patient.firstName || patient.personal?.firstName || ''} {patient.lastName || patient.personal?.lastName || ''}</p>
              {patientHistory.length > 0 && (
                <p className="text-sm text-blue-600">
                  {patientHistory.length} önceki ziyaret • Son: {new Date(patientHistory[0].visitDate).toLocaleDateString('tr-TR')}
                </p>
              )}
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600" disabled={loading}>
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === 'visit' && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Ziyaret Bilgileri</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ziyaret Türü</label>
                      <select
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.visitType}
                        onChange={(e) => handleVisitTypeChange(e.target.value)}
                      >
                        <option value="initial">İlk Görüşme</option>
                        <option value="routine">Rutin Kontrol</option>
                        <option value="followup">Takip Ziyareti</option>
                        <option value="emergency">Acil Durum</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Süre (dakika)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.duration}
                        onChange={(e) => setVisitData(prev => ({ ...prev, duration: e.target.value }))}
                        placeholder="45"
                      />
                    </div>
                  </div>
                </div>

                {/* Ziyaret türüne göre dinamik alanlar */}
                {getVisitSpecificFields()}

                <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Genel Değerlendirme</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Genel Sağlık Durumu</label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.generalAssessment}
                        onChange={(e) => setVisitData(prev => ({ ...prev, generalAssessment: e.target.value }))}
                        placeholder="Genel sağlık durumu değerlendirmesi..."
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Motivasyon ve Uyum</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Danışan Motivasyonu (1-10)</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.patientMotivation}
                        onChange={(e) => setVisitData(prev => ({ ...prev, patientMotivation: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Programa Uyum (1-10)</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.complianceLevel}
                        onChange={(e) => setVisitData(prev => ({ ...prev, complianceLevel: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Genel İlerleme</label>
                      <select
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.overallProgress}
                        onChange={(e) => setVisitData(prev => ({ ...prev, overallProgress: e.target.value }))}
                      >
                        <option value="">Seçiniz</option>
                        <option value="poor">Zayıf</option>
                        <option value="fair">Orta</option>
                        <option value="good">İyi</option>
                        <option value="excellent">Mükemmel</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tanita Sekmesi */}
            {activeTab === 'tanita' && (
              <div className="space-y-6">
                {/* Genel Tanita Verileri */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">🔬 Genel Vücut Analizi</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Toplam Vücut Yağ Oranı (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.bodyFatPercentage}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, bodyFatPercentage: e.target.value }))}
                        placeholder="18.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Toplam Kas Kütlesi (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.muscleMass}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, muscleMass: e.target.value }))}
                        placeholder="48.2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vücut Suyu Oranı (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.bodyWaterPercentage}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, bodyWaterPercentage: e.target.value }))}
                        placeholder="55.8"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">İç Yağlanma (Viseral)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.visceralFatLevel}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, visceralFatLevel: e.target.value }))}
                        placeholder="5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Deri Altı Yağ (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.subcutaneousFat}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, subcutaneousFat: e.target.value }))}
                        placeholder="12.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">BMR (kcal)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.bmr}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, bmr: e.target.value }))}
                        placeholder="1450"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Protein Oranı (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.proteinPercentage}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, proteinPercentage: e.target.value }))}
                        placeholder="16.8"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Mineral Oranı (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.mineralPercentage}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, mineralPercentage: e.target.value }))}
                        placeholder="4.2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vücut Yaşı</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={tanitaData.bodyAge}
                        onChange={(e) => setTanitaData(prev => ({ ...prev, bodyAge: e.target.value }))}
                        placeholder="28"
                      />
                    </div>
                  </div>
                </div>

                {/* Profesyonel Anatomik Vücut Haritası */}
                <div className="bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 rounded-xl p-6 border border-indigo-200 shadow-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">🧬 Bölgesel Vücut Kompozisyon Analizi</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    
                    {/* Anatomik Görsel - Ortalanmış */}
                    <div className="flex justify-center mb-6">
                      <div className="relative bg-white rounded-2xl p-6 shadow-2xl border border-gray-200">
                        <div className="relative">
                          <img 
                            src="/images/anatomy-diagram.png" 
                            alt="Anatomik Kas Diyagramı" 
                            className="w-full max-w-sm h-auto drop-shadow-lg rounded-lg"
                            style={{ maxHeight: '600px' }}
                          />
                          
                          {/* Tıklanabilir Alanlar - Image Map kullanacağız */}
                          <div className="absolute inset-0 pointer-events-none">
                            {/* Sol Kol Alanı */}
                            <div 
                              className="absolute cursor-pointer pointer-events-auto hover:bg-red-500 hover:bg-opacity-20 rounded-lg transition-all duration-300"
                              style={{
                                left: '15%',
                                top: '20%',
                                width: '20%',
                                height: '35%'
                              }}
                              onClick={() => {
                                // Sol kol seçildiğinde
                                console.log('Sol kol seçildi');
                              }}
                              title="Sol Kol"
                            />
                            
                            {/* Sağ Kol Alanı */}
                            <div 
                              className="absolute cursor-pointer pointer-events-auto hover:bg-red-500 hover:bg-opacity-20 rounded-lg transition-all duration-300"
                              style={{
                                right: '15%',
                                top: '20%',
                                width: '20%',
                                height: '35%'
                              }}
                              onClick={() => {
                                // Sağ kol seçildiğinde
                                console.log('Sağ kol seçildi');
                              }}
                              title="Sağ Kol"
                            />
                            
                            {/* Karın Alanı */}
                            <div 
                              className="absolute cursor-pointer pointer-events-auto hover:bg-purple-500 hover:bg-opacity-20 rounded-lg transition-all duration-300"
                              style={{
                                left: '40%',
                                top: '40%',
                                width: '20%',
                                height: '25%'
                              }}
                              onClick={() => {
                                // Karın seçildiğinde
                                console.log('Karın seçildi');
                              }}
                              title="Karın"
                            />
                            
                            {/* Sol Bacak Alanı */}
                            <div 
                              className="absolute cursor-pointer pointer-events-auto hover:bg-red-500 hover:bg-opacity-20 rounded-lg transition-all duration-300"
                              style={{
                                left: '25%',
                                top: '65%',
                                width: '20%',
                                height: '30%'
                              }}
                              onClick={() => {
                                // Sol bacak seçildiğinde
                                console.log('Sol bacak seçildi');
                              }}
                              title="Sol Bacak"
                            />
                            
                            {/* Sağ Bacak Alanı */}
                            <div 
                              className="absolute cursor-pointer pointer-events-auto hover:bg-red-500 hover:bg-opacity-20 rounded-lg transition-all duration-300"
                              style={{
                                right: '25%',
                                top: '65%',
                                width: '20%',
                                height: '30%'
                              }}
                              onClick={() => {
                                // Sağ bacak seçildiğinde
                                console.log('Sağ bacak seçildi');
                              }}
                              title="Sağ Bacak"
                            />
                          </div>
                        </div>
                        
                        {/* Görsel Bilgisi */}
                        <div className="text-center mt-4 text-sm text-gray-600">
                          <p className="font-medium">Anatomik Kas Diyagramı</p>
                          <p className="text-xs text-gray-500">Vücut bölgesini seçmek için tıklayın</p>
                        </div>
                      </div>
                    </div>

                    {/* Bölgesel Veri Girişi - Basitleştirilmiş */}
                    <div className="space-y-6">
                      <h4 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Bölgesel Kompozisyon Analizi</h4>
                      
                      {/* Karın Bölgesi - Ana Odak */}
                      <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl border-2 border-purple-200 shadow-md">
                        <h5 className="text-lg font-bold text-purple-800 mb-4 flex items-center">
                          🫃 Karın Bölgesi
                          <span className="ml-2 text-sm bg-purple-200 text-purple-700 px-2 py-1 rounded-full">Ana Bölge</span>
                        </h5>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-purple-700 mb-2">Yağ Oranı (%)</label>
                            <input
                              type="number"
                              step="0.1"
                              placeholder="ör: 15.2"
                              className="w-full px-4 py-3 text-lg border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                              value={tanitaData.bodyRegions.abdomen.fat}
                              onChange={(e) => setTanitaData(prev => ({
                                ...prev,
                                bodyRegions: { ...prev.bodyRegions, abdomen: { ...prev.bodyRegions.abdomen, fat: e.target.value }}
                              }))}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-purple-700 mb-2">Kas Oranı (%)</label>
                            <input
                              type="number"
                              step="0.1"
                              placeholder="ör: 42.8"
                              className="w-full px-4 py-3 text-lg border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                              value={tanitaData.bodyRegions.abdomen.muscle}
                              onChange={(e) => setTanitaData(prev => ({
                                ...prev,
                                bodyRegions: { ...prev.bodyRegions, abdomen: { ...prev.bodyRegions.abdomen, muscle: e.target.value }}
                              }))}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Kol Bölgeleri */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-5 rounded-xl border-2 border-orange-200 shadow-md">
                          <h5 className="text-md font-bold text-orange-800 mb-3 flex items-center">💪 Sol Kol</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-orange-700 mb-1">Yağ %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="8.5"
                                className="w-full px-3 py-2 border-2 border-orange-300 rounded-lg focus:border-orange-500"
                                value={tanitaData.bodyRegions.leftArm.fat}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, leftArm: { ...prev.bodyRegions.leftArm, fat: e.target.value }}
                                }))}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-orange-700 mb-1">Kas %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="38.2"
                                className="w-full px-3 py-2 border-2 border-orange-300 rounded-lg focus:border-orange-500"
                                value={tanitaData.bodyRegions.leftArm.muscle}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, leftArm: { ...prev.bodyRegions.leftArm, muscle: e.target.value }}
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-5 rounded-xl border-2 border-orange-200 shadow-md">
                          <h5 className="text-md font-bold text-orange-800 mb-3 flex items-center">💪 Sağ Kol</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-orange-700 mb-1">Yağ %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="8.5"
                                className="w-full px-3 py-2 border-2 border-orange-300 rounded-lg focus:border-orange-500"
                                value={tanitaData.bodyRegions.rightArm.fat}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, rightArm: { ...prev.bodyRegions.rightArm, fat: e.target.value }}
                                }))}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-orange-700 mb-1">Kas %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="38.2"
                                className="w-full px-3 py-2 border-2 border-orange-300 rounded-lg focus:border-orange-500"
                                value={tanitaData.bodyRegions.rightArm.muscle}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, rightArm: { ...prev.bodyRegions.rightArm, muscle: e.target.value }}
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bacak Bölgeleri */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-5 rounded-xl border-2 border-amber-200 shadow-md">
                          <h5 className="text-md font-bold text-amber-800 mb-3 flex items-center">🦵 Sol Bacak</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-amber-700 mb-1">Yağ %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="12.8"
                                className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:border-amber-500"
                                value={tanitaData.bodyRegions.leftLeg.fat}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, leftLeg: { ...prev.bodyRegions.leftLeg, fat: e.target.value }}
                                }))}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-amber-700 mb-1">Kas %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="45.6"
                                className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:border-amber-500"
                                value={tanitaData.bodyRegions.leftLeg.muscle}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, leftLeg: { ...prev.bodyRegions.leftLeg, muscle: e.target.value }}
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-amber-50 to-amber-100 p-5 rounded-xl border-2 border-amber-200 shadow-md">
                          <h5 className="text-md font-bold text-amber-800 mb-3 flex items-center">🦵 Sağ Bacak</h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-amber-700 mb-1">Yağ %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="12.8"
                                className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:border-amber-500"
                                value={tanitaData.bodyRegions.rightLeg.fat}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, rightLeg: { ...prev.bodyRegions.rightLeg, fat: e.target.value }}
                                }))}
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-amber-700 mb-1">Kas %</label>
                              <input
                                type="number"
                                step="0.1"
                                placeholder="45.6"
                                className="w-full px-3 py-2 border-2 border-amber-300 rounded-lg focus:border-amber-500"
                                value={tanitaData.bodyRegions.rightLeg.muscle}
                                onChange={(e) => setTanitaData(prev => ({
                                  ...prev,
                                  bodyRegions: { ...prev.bodyRegions, rightLeg: { ...prev.bodyRegions.rightLeg, muscle: e.target.value }}
                                }))}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Analiz Özeti */}
                      <div className="bg-gradient-to-r from-slate-50 to-slate-100 p-4 rounded-xl border border-slate-200">
                        <h5 className="text-sm font-bold text-slate-700 mb-2">📊 Hızlı Değerlendirme</h5>
                        <div className="text-xs text-slate-600 space-y-1">
                          <p>• Ideal yağ oranı: ♂ %10-20, ♀ %16-30</p>
                          <p>• Ideal kas oranı: ♂ %40-50, ♀ %30-40</p>
                          <p>• Bölgesel farklar %2-5 arası normal</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notlar */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">📝 Analiz Notları</h3>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    value={tanitaData.notes}
                    onChange={(e) => setTanitaData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Tanita analizi ve anatomik dağılım ile ilgili detaylı notlar, gözlemler ve öneriler..."
                  />
                </div>
              </div>
            )}

            {/* Antropometrik Ölçümler */}
            {activeTab === 'anthropometric' && (
              <div className="space-y-6">
                <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Antropometrik Ölçümler</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Boy (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.height}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, height: e.target.value }))}
                        placeholder="170.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kilo (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.weight}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, weight: e.target.value }))}
                        placeholder="72.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">BMI</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100"
                        value={anthropometricData.height && anthropometricData.weight ? 
                          (parseFloat(anthropometricData.weight) / Math.pow(parseFloat(anthropometricData.height) / 100, 2)).toFixed(1) : ''}
                        placeholder="Otomatik hesaplanır"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Bel Çevresi (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.waistCircumference}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, waistCircumference: e.target.value }))}
                        placeholder="85.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kalça Çevresi (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.hipCircumference}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, hipCircumference: e.target.value }))}
                        placeholder="95.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Boyun Çevresi (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.neckCircumference}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, neckCircumference: e.target.value }))}
                        placeholder="35.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kol Çevresi (cm)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={anthropometricData.armCircumference}
                        onChange={(e) => setAnthropometricData(prev => ({ ...prev, armCircumference: e.target.value }))}
                        placeholder="28.0"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ölçüm Notları</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      value={anthropometricData.notes}
                      onChange={(e) => setAnthropometricData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Ölçümlerle ilgili notlar..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Kan Değerleri */}
            {activeTab === 'biochemical' && (
              <div className="space-y-6">
                <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Biyokimyasal Veriler</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Glukoz (mg/dL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.glucose}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, glucose: e.target.value }))}
                        placeholder="95"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">HbA1c (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.hba1c}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, hba1c: e.target.value }))}
                        placeholder="5.6"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Total Kolesterol (mg/dL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.totalCholesterol}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, totalCholesterol: e.target.value }))}
                        placeholder="180"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">LDL Kolesterol (mg/dL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.ldlCholesterol}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, ldlCholesterol: e.target.value }))}
                        placeholder="110"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">HDL Kolesterol (mg/dL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.hdlCholesterol}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, hdlCholesterol: e.target.value }))}
                        placeholder="45"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Trigliserit (mg/dL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.triglycerides}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, triglycerides: e.target.value }))}
                        placeholder="120"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">TSH (mIU/L)</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.tsh}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, tsh: e.target.value }))}
                        placeholder="2.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vitamin D (ng/mL)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.vitaminD}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, vitaminD: e.target.value }))}
                        placeholder="25.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vitamin B12 (pg/mL)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.vitaminB12}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, vitaminB12: e.target.value }))}
                        placeholder="350"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Ferritin (ng/mL)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.ferritin}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, ferritin: e.target.value }))}
                        placeholder="45.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Kreatinin (mg/dL)</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.creatinine}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, creatinine: e.target.value }))}
                        placeholder="0.85"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ALT (U/L)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.alt}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, alt: e.target.value }))}
                        placeholder="25"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">AST (U/L)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={biochemicalData.ast}
                        onChange={(e) => setBiochemicalData(prev => ({ ...prev, ast: e.target.value }))}
                        placeholder="20"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Laboratuvar Notları</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      value={biochemicalData.notes}
                      onChange={(e) => setBiochemicalData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Laboratuvar sonuçları ile ilgili notlar..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Beslenme */}
            {activeTab === 'nutrition' && (
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Beslenme Analizi</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Günlük Kalori (kcal)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.dailyCalories}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, dailyCalories: e.target.value }))}
                        placeholder="1800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Protein (g)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.proteinIntake}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, proteinIntake: e.target.value }))}
                        placeholder="90"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Karbonhidrat (g)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.carbIntake}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, carbIntake: e.target.value }))}
                        placeholder="225"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Yağ (g)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.fatIntake}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, fatIntake: e.target.value }))}
                        placeholder="60"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Su (L)</label>
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.waterIntake}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, waterIntake: e.target.value }))}
                        placeholder="2.5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Öğün Sayısı</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={nutritionData.mealCount}
                        onChange={(e) => setNutritionData(prev => ({ ...prev, mealCount: e.target.value }))}
                        placeholder="3"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Beslenme Notları</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      value={nutritionData.notes}
                      onChange={(e) => setNutritionData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Beslenme alışkanlıkları, kısıtlamalar vs..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Aktivite */}
            {activeTab === 'activity' && (
              <div className="space-y-6">
                <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Fiziksel Aktivite</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Egzersiz Türü</label>
                      <select
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={activityData.exerciseType}
                        onChange={(e) => setActivityData(prev => ({ ...prev, exerciseType: e.target.value }))}
                      >
                        <option value="">Seçiniz</option>
                        <option value="cardio">Kardiyovasküler</option>
                        <option value="strength">Direnç Antrenmanı</option>
                        <option value="walking">Yürüyüş</option>
                        <option value="swimming">Yüzme</option>
                        <option value="cycling">Bisiklet</option>
                        <option value="other">Diğer</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Egzersiz Sıklığı (hafta/gün)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={activityData.exerciseFrequency}
                        onChange={(e) => setActivityData(prev => ({ ...prev, exerciseFrequency: e.target.value }))}
                        placeholder="3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Egzersiz Süresi (dakika)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={activityData.exerciseDuration}
                        onChange={(e) => setActivityData(prev => ({ ...prev, exerciseDuration: e.target.value }))}
                        placeholder="45"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Uyku Saati</label>
                      <input
                        type="number"
                        step="0.5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={activityData.sleepHours}
                        onChange={(e) => setActivityData(prev => ({ ...prev, sleepHours: e.target.value }))}
                        placeholder="7.5"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Aktivite Notları</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      value={activityData.notes}
                      onChange={(e) => setActivityData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Egzersiz alışkanlıkları, kısıtlamalar vs..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notlar */}
            {activeTab === 'notes' && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Öneriler ve Klinik Notlar</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Öneriler</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.recommendations}
                        onChange={(e) => setVisitData(prev => ({ ...prev, recommendations: e.target.value }))}
                        placeholder="Bu ziyaret için öneriler..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Klinik Notlar</label>
                      <textarea
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        value={visitData.clinicalNotes}
                        onChange={(e) => setVisitData(prev => ({ ...prev, clinicalNotes: e.target.value }))}
                        placeholder="Detaylı klinik notlar ve gözlemler..."
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex space-x-4">
          <button 
            onClick={onClose}
            disabled={loading}
            className="flex-1 border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 disabled:opacity-50"
          >
            İptal
          </button>
          <button 
            onClick={handleSave}
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Kaydediliyor...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Verileri Kaydet</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
