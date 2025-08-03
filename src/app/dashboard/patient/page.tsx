'use client'

import { useState, useEffect } from 'react'
import { Heart, TrendingDown, Target, Calendar, Bell, LogOut, ChevronDown, User, Check, Clock, Award, BarChart3, Apple, Droplets, Activity, MessageCircle, Plus, Scale, FileText, Brain } from 'lucide-react'
import Link from 'next/link'

// Logo Component
function LogoComponent({ className, size = 'small' }: { className?: string, size?: 'small' | 'large' }) {
  const [logoError, setLogoError] = useState(false)
  
  const sizeClasses = size === 'large' 
    ? 'w-64 h-64' 
    : 'w-full h-full'
  
  if (logoError) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        {size === 'large' ? (
          <div className="text-center">
            <Heart className="w-16 h-16 text-pink-500 mx-auto mb-4" />
            <div className="text-2xl font-bold text-gray-800">Elçin Çalış</div>
            <div className="text-lg text-gray-600">Diyetisyen</div>
          </div>
        ) : (
          <Heart className="w-5 h-5 text-white" />
        )}
      </div>
    )
  }
  
  return (
    <img 
      src="/images/logo.png" 
      alt={size === 'large' ? "Diyetisyen Elçin Çalış Logo" : "Logo"}
      className={`${sizeClasses} object-contain ${size === 'large' ? 'p-4' : ''}`}
      onError={() => setLogoError(true)}
    />
  )
}

export default function PatientDashboard() {
  const [currentTab, setCurrentTab] = useState('dashboard')
  const [patientData, setPatientData] = useState<any>(null)
  const [measurementData, setMeasurementData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [loadingMeasurements, setLoadingMeasurements] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showAddWeight, setShowAddWeight] = useState(false)
  const [newWeight, setNewWeight] = useState({
    weight: '',
    bodyFat: '',
    muscleMass: '',
    notes: ''
  })

  // Get patient ID from localStorage or token
  const getPatientId = () => {
    // 1. localStorage'dan patientId kontrol et
    const patientId = localStorage.getItem('patientId')
    console.log('🔍 Checking localStorage patientId:', patientId)
    if (patientId) return patientId
    
    // 2. Patient data'dan ID al
    const patientData = localStorage.getItem('patientData')
    if (patientData) {
      try {
        const parsed = JSON.parse(patientData)
        console.log('🔍 Trying patientData:', parsed.id)
        if (parsed.id) {
          // localStorage'a da kaydet
          localStorage.setItem('patientId', parsed.id)
          return parsed.id
        }
      } catch (e) {
        console.error('❌ Patient data parse error:', e)
      }
    }
    
    // 3. URL parametresinden al (admin'den yönlendirme için)
    const urlParams = new URLSearchParams(window.location.search)
    const urlPatientId = urlParams.get('patientId')
    if (urlPatientId) {
      console.log('🔍 Found patientId in URL:', urlPatientId)
      localStorage.setItem('patientId', urlPatientId)
      return urlPatientId
    }
    
    console.log('❌ No patientId found anywhere')
    return null
  }

  // Load patient data
  const loadPatientData = async () => {
    try {
      setLoading(true)
      const patientId = getPatientId()
      
      if (!patientId) {
        setError('Oturum bulunamadı. Lütfen tekrar giriş yapın.')
        return
      }

      const response = await fetch(`/api/patients/${patientId}`)
      const result = await response.json()

      if (result.success) {
        setPatientData(result.data)
        setError(null)
      } else {
        setError(result.error || 'Veri yüklenirken hata oluştu')
      }
    } catch (err) {
      setError('Sunucu hatası. Lütfen tekrar deneyin.')
      console.error('Patient data loading error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Load measurement data
  const loadMeasurementData = async () => {
    try {
      setLoadingMeasurements(true)
      const patientId = getPatientId()
      
      if (!patientId) return

      const response = await fetch(`/api/patients/measurements?patientId=${patientId}`)
      const result = await response.json()

      if (result.success) {
        setMeasurementData(result.data)
      } else {
        console.error('Measurement data loading error:', result.error)
      }
    } catch (err) {
      console.error('Measurement data loading error:', err)
    } finally {
      setLoadingMeasurements(false)
    }
  }

  // Component mount
  useEffect(() => {
    loadPatientData()
  }, [])

  // Load measurements when tab changes to measurements
  useEffect(() => {
    if (currentTab === 'measurements' && !measurementData) {
      loadMeasurementData()
    }
  }, [currentTab])

  // Calculate derived data
  const getDerivedData = () => {
    if (!patientData) return null

    const fullName = `${patientData.firstName} ${patientData.lastName}`
    const age = patientData.dateOfBirth ? 
      Math.floor((Date.now() - new Date(patientData.dateOfBirth).getTime()) / (365.25 * 24 * 60 * 60 * 1000)) : null
    
    const weeksSinceStart = Math.floor(
      (Date.now() - new Date(patientData.createdAt).getTime()) / (7 * 24 * 60 * 60 * 1000)
    )

    return {
      fullName,
      age,
      weeksSinceStart,
      weeklyGoal: -0.5, // Bu hedef daha sonra ayarlanabilir
      adherenceRate: 85, // Bu hesaplanabilir
      nextAppointment: 'Randevu Yok', // Bu konsültasyon verilerinden gelecek
      currentPlan: 'Mevcut Plan', // Bu diet plan verilerinden gelecek
      dailyCalories: 1350 // Bu aktif diet plan'dan gelecek
    }
  }

  const derivedData = getDerivedData()

  const todaysMeals = [
    {
      time: 'Kahvaltı',
      completed: true,
      foods: [
        '2 dilim kepekli ekmek (120 kcal)',
        '1 ks beyaz peynir (80 kcal)',
        '1 adet domates (15 kcal)',
        '1 ks ceviz (40 kcal)'
      ],
      totalCalories: 255,
      targetCalories: 300
    },
    {
      time: 'Öğle',
      completed: false,
      foods: [
        '150g ızgara tavuk (200 kcal)',
        '1 porsiyon bulgur pilavı (150 kcal)',
        'Mevsim salatası (50 kcal)',
        '1 ks zeytinyağı (90 kcal)'
      ],
      totalCalories: 490,
      targetCalories: 500
    },
    {
      time: 'Akşam',
      completed: false,
      foods: [
        '150g ızgara balık (180 kcal)',
        'Haşlanmış sebze (80 kcal)',
        '1 porsiyon yoğurt (60 kcal)',
        '1 adet meyve (80 kcal)'
      ],
      totalCalories: 400,
      targetCalories: 400
    }
  ]

  const waterIntake = {
    target: 2500, // ml
    current: 1200, // ml
    glasses: [
      { time: '08:00', completed: true },
      { time: '10:00', completed: true },
      { time: '12:00', completed: true },
      { time: '14:00', completed: false },
      { time: '16:00', completed: false },
      { time: '18:00', completed: false },
      { time: '20:00', completed: false },
      { time: '22:00', completed: false }
    ]
  }

  const handleMealComplete = (mealIndex: number) => {
    // TODO: API call to mark meal as completed
    console.log(`Meal ${mealIndex} completed`)
  }

  const handleWaterGlass = (glassIndex: number) => {
    // TODO: API call to track water intake
    console.log(`Water glass ${glassIndex} completed`)
  }

  // Add weight record
  const handleAddWeight = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const patientId = getPatientId()
      const response = await fetch('/api/weight-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientId,
          weight: parseFloat(newWeight.weight),
          bodyFat: newWeight.bodyFat ? parseFloat(newWeight.bodyFat) : null,
          muscleMass: newWeight.muscleMass ? parseFloat(newWeight.muscleMass) : null,
          notes: newWeight.notes
        })
      })

      const result = await response.json()
      
      if (result.success) {
        setShowAddWeight(false)
        setNewWeight({ weight: '', bodyFat: '', muscleMass: '', notes: '' })
        loadPatientData() // Refresh data
      } else {
        alert(`Hata: ${result.error}`)
      }
    } catch (error) {
      alert('Kilo kaydı eklenirken hata oluştu')
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verileriniz yükleniyor...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Bir Hata Oluştu</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={loadPatientData}
            className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
          >
            Tekrar Dene
          </button>
        </div>
      </div>
    )
  }

  // No data state
  if (!patientData || !derivedData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Veri bulunamadı</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center overflow-hidden">
                <LogoComponent className="w-full h-full" size="small" />
              </div>
              <span className="text-lg font-semibold text-gray-800">Diyetisyen Elçin Çalış</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{derivedData.fullName}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Hoş Geldiniz, {patientData.firstName}! 👋
          </h1>
          <p className="text-gray-600">
            {derivedData.currentPlan} programınızın {derivedData.weeksSinceStart}. haftasındasınız
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'dashboard'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentTab('nutrition')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'nutrition'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Beslenme Planı
            </button>
            <button
              onClick={() => setCurrentTab('progress')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'progress'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              İlerleme Grafikleri
            </button>
            <button
              onClick={() => setCurrentTab('measurements')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'measurements'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Ölçümlerim
            </button>
            <button
              onClick={() => setCurrentTab('appointments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                currentTab === 'appointments'
                  ? 'border-pink-500 text-pink-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Randevularım
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {currentTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Mevcut Kilo</p>
                    <p className="text-2xl font-bold text-gray-900">{patientData.currentWeight || 0} kg</p>
                    <p className="text-xs text-blue-600">{patientData.weightLoss > 0 ? `-${patientData.weightLoss}` : '0'} kg</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Hedefe Kalan</p>
                    <p className="text-2xl font-bold text-gray-900">{patientData.targetWeight ? (patientData.currentWeight - patientData.targetWeight).toFixed(1) : '0'} kg</p>
                    <p className="text-xs text-green-600">Hedef: {patientData.targetWeight || 'Belirlenmemiş'} kg</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Programa Uyum</p>
                    <p className="text-2xl font-bold text-gray-900">{derivedData.adherenceRate}%</p>
                    <p className="text-xs text-orange-600">{derivedData.weeksSinceStart} hafta</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-600">Sonraki Randevu</p>
                    <p className="text-sm font-bold text-gray-900">{derivedData.nextAppointment === 'Randevu Yok' ? 'Yok' : '29 Haz'}</p>
                    <p className="text-xs text-purple-600">{derivedData.nextAppointment === 'Randevu Yok' ? 'Belirlenmemiş' : '14:00'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Today's Nutrition */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">Bugünün Beslenme Planı</h2>
                    <span className="text-sm text-gray-600">25 Haziran 2024</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="space-y-6">
                    {todaysMeals.map((meal, index) => (
                      <div key={index} className={`border rounded-lg p-4 ${meal.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${meal.completed ? 'bg-green-500' : 'bg-gray-300'}`}>
                              {meal.completed ? (
                                <Check className="w-4 h-4 text-white" />
                              ) : (
                                <Clock className="w-4 h-4 text-gray-600" />
                              )}
                            </div>
                            <h3 className="font-semibold text-gray-900">{meal.time}</h3>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-medium text-gray-900">{meal.totalCalories} kcal</span>
                            <span className="text-xs text-gray-600 ml-1">/ {meal.targetCalories}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-1 mb-3">
                          {meal.foods.map((food, foodIndex) => (
                            <p key={foodIndex} className="text-sm text-gray-600">• {food}</p>
                          ))}
                        </div>
                        
                        {!meal.completed && (
                          <button 
                            onClick={() => handleMealComplete(index)}
                            className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-pink-600 hover:to-orange-500 transition-colors"
                          >
                            Tamamlandı Olarak İşaretle
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Water Intake & Quick Actions */}
              <div className="space-y-6">
                {/* Water Tracking */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Su Takibi</h3>
                    <Droplets className="w-6 h-6 text-blue-500" />
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>İçilen: {waterIntake.current} ml</span>
                      <span>Hedef: {waterIntake.target} ml</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${(waterIntake.current / waterIntake.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-2">
                    {waterIntake.glasses.map((glass, index) => (
                      <button
                        key={index}
                        onClick={() => handleWaterGlass(index)}
                        className={`aspect-square rounded-lg border-2 flex items-center justify-center text-xs ${
                          glass.completed 
                            ? 'bg-blue-100 border-blue-300 text-blue-700' 
                            : 'bg-gray-50 border-gray-200 text-gray-400 hover:bg-blue-50'
                        }`}
                      >
                        <Droplets className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Hızlı İşlemler</h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center space-x-3 p-3 bg-pink-50 border border-pink-200 rounded-lg hover:bg-pink-100 transition-colors">
                      <MessageCircle className="w-5 h-5 text-pink-600" />
                      <span className="text-pink-700 font-medium">Diyetisyen ile İletişim</span>
                    </button>
                    
                    <button className="w-full flex items-center space-x-3 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span className="text-blue-700 font-medium">İlerleme Raporları</span>
                    </button>
                    
                    <button className="w-full flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                      <Calendar className="w-5 h-5 text-green-600" />
                      <span className="text-green-700 font-medium">Randevu Al</span>
                    </button>
                  </div>
                </div>

                {/* Today's Achievement */}
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-xl p-6 text-white">
                  <div className="flex items-center space-x-3 mb-3">
                    <Award className="w-8 h-8" />
                    <div>
                      <h3 className="font-semibold">Günün Başarısı!</h3>
                      <p className="text-sm opacity-90">Kahvaltınızı planlandığı gibi tamamladınız</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'nutrition' && (
          <div className="text-center py-12">
            <Apple className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Detaylı Beslenme Planı</h3>
            <p className="text-gray-600">Haftalık menüler ve besin değerleri yakında eklenecek</p>
          </div>
        )}

        {currentTab === 'progress' && (
          <div className="space-y-8">
            {/* Progress Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">BMI</h3>
                  <div className="text-2xl font-bold text-blue-600">{patientData.bmi || 'N/A'}</div>
                </div>
                <div className="text-sm text-gray-600">
                  {patientData.bmi ? (
                    patientData.bmi < 18.5 ? 'Zayıf' :
                    patientData.bmi < 25 ? 'Normal' :
                    patientData.bmi < 30 ? 'Fazla Kilo' : 'Obez'
                  ) : 'Hesaplanamadı'}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">İlerleme</h3>
                  <div className="text-2xl font-bold text-green-600">{patientData.progressPercentage || 0}%</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                    style={{ width: `${patientData.progressPercentage || 0}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Toplam Kayıt</h3>
                  <div className="text-2xl font-bold text-purple-600">{patientData.weightRecords?.length || 0}</div>
                </div>
                <div className="text-sm text-gray-600">Kilo ölçümü</div>
              </div>
            </div>

            {/* Weight Records */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">Kilo Takibi</h2>
                  <button 
                    onClick={() => setShowAddWeight(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Kilo Ekle</span>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {patientData.weightRecords && patientData.weightRecords.length > 0 ? (
                  <div className="space-y-4">
                    {patientData.weightRecords.slice(0, 10).map((record: any, index: number) => (
                      <div key={record.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                            {record.weight}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{record.weight} kg</p>
                            <p className="text-sm text-gray-600">
                              {new Date(record.date || record.recordDate).toLocaleDateString('tr-TR')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          {record.bodyFat && (
                            <p className="text-sm text-gray-600">Yağ: %{record.bodyFat}</p>
                          )}
                          {record.muscleMass && (
                            <p className="text-sm text-gray-600">Kas: {record.muscleMass} kg</p>
                          )}
                          {record.notes && (
                            <p className="text-xs text-gray-500 mt-1">{record.notes}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz Kilo Kaydı Yok</h3>
                    <p className="text-gray-600 mb-4">İlk kilo ölçümünüzü ekleyin</p>
                    <button 
                      onClick={() => setShowAddWeight(true)}
                      className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                    >
                      İlk Kaydı Ekle
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {currentTab === 'measurements' && (
          <div className="space-y-6">
            {loadingMeasurements ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-pink-500 mx-auto mb-4"></div>
                <p className="text-gray-600">Ölçümleriniz yükleniyor...</p>
              </div>
            ) : measurementData ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Antropometrik Ölçümler */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Scale className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Antropometrik Ölçümler</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    {measurementData.anthropometric && measurementData.anthropometric.length > 0 ? (
                      <div className="space-y-4">
                        {measurementData.anthropometric.slice(0, 3).map((measurement: any) => (
                          <div key={measurement.id} className="border rounded-lg p-4 bg-gray-50">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              {measurement.height && (
                                <div>
                                  <span className="text-gray-600">Boy:</span>
                                  <span className="font-medium ml-2">{measurement.height} cm</span>
                                </div>
                              )}
                              {measurement.weight && (
                                <div>
                                  <span className="text-gray-600">Kilo:</span>
                                  <span className="font-medium ml-2">{measurement.weight} kg</span>
                                </div>
                              )}
                              {measurement.bmi && (
                                <div>
                                  <span className="text-gray-600">BMI:</span>
                                  <span className="font-medium ml-2">{measurement.bmi.toFixed(1)}</span>
                                </div>
                              )}
                              {measurement.waistCircumference && (
                                <div>
                                  <span className="text-gray-600">Bel:</span>
                                  <span className="font-medium ml-2">{measurement.waistCircumference} cm</span>
                                </div>
                              )}
                              {measurement.bodyFatPercentage && (
                                <div>
                                  <span className="text-gray-600">Yağ Oranı:</span>
                                  <span className="font-medium ml-2">%{measurement.bodyFatPercentage}</span>
                                </div>
                              )}
                              {measurement.muscleMass && (
                                <div>
                                  <span className="text-gray-600">Kas Kütlesi:</span>
                                  <span className="font-medium ml-2">{measurement.muscleMass} kg</span>
                                </div>
                              )}
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              {new Date(measurement.measurementDate).toLocaleDateString('tr-TR')}
                            </div>
                            {measurement.notes && (
                              <div className="mt-2 text-sm text-gray-600 italic">
                                "{measurement.notes}"
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Scale className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Henüz ölçüm kaydı bulunmuyor</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Laboratuvar Sonuçları */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <Droplets className="w-6 h-6 text-red-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Laboratuvar Sonuçları</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    {measurementData.biochemical && measurementData.biochemical.length > 0 ? (
                      <div className="space-y-4">
                        {measurementData.biochemical.slice(0, 3).map((lab: any) => (
                          <div key={lab.id} className="border rounded-lg p-4 bg-gray-50">
                            <div className="grid grid-cols-1 gap-2 text-sm">
                              {lab.vitaminD && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Vitamin D:</span>
                                  <span className="font-medium">{lab.vitaminD} nmol/L</span>
                                </div>
                              )}
                              {lab.vitaminB12 && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">B12:</span>
                                  <span className="font-medium">{lab.vitaminB12} pmol/L</span>
                                </div>
                              )}
                              {lab.iron && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Demir:</span>
                                  <span className="font-medium">{lab.iron} μmol/L</span>
                                </div>
                              )}
                              {lab.glucose && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Glukoz:</span>
                                  <span className="font-medium">{lab.glucose} mmol/L</span>
                                </div>
                              )}
                              {lab.hba1c && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">HbA1c:</span>
                                  <span className="font-medium">%{lab.hba1c}</span>
                                </div>
                              )}
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              {new Date(lab.testDate).toLocaleDateString('tr-TR')}
                              {lab.laboratoryName && ` - ${lab.laboratoryName}`}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Droplets className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Henüz laboratuvar sonucu bulunmuyor</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Beslenme Değerlendirmesi */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Activity className="w-6 h-6 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Beslenme Değerlendirmesi</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    {measurementData.nutritional && measurementData.nutritional.length > 0 ? (
                      <div className="space-y-4">
                        {measurementData.nutritional.slice(0, 2).map((nutrition: any) => (
                          <div key={nutrition.id} className="border rounded-lg p-4 bg-gray-50">
                            <div className="grid grid-cols-1 gap-2 text-sm">
                              {nutrition.totalEnergyNeed && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Enerji İhtiyacı:</span>
                                  <span className="font-medium">{nutrition.totalEnergyNeed} kcal</span>
                                </div>
                              )}
                              {nutrition.totalProteinNeed && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Protein İhtiyacı:</span>
                                  <span className="font-medium">{nutrition.totalProteinNeed} g</span>
                                </div>
                              )}
                              {nutrition.mustRiskLevel && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">MUST Risk:</span>
                                  <span className={`font-medium ${
                                    nutrition.mustRiskLevel === 'Yüksek' ? 'text-red-600' :
                                    nutrition.mustRiskLevel === 'Orta' ? 'text-yellow-600' : 'text-green-600'
                                  }`}>
                                    {nutrition.mustRiskLevel}
                                  </span>
                                </div>
                              )}
                              {nutrition.appetiteLevel && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">İştah Durumu:</span>
                                  <span className="font-medium">{nutrition.appetiteLevel}</span>
                                </div>
                              )}
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              {new Date(nutrition.assessmentDate).toLocaleDateString('tr-TR')}
                            </div>
                            {nutrition.recommendations && (
                              <div className="mt-2 text-sm text-blue-600 italic">
                                Öneri: {nutrition.recommendations}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Activity className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Henüz beslenme değerlendirmesi bulunmuyor</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Klinik Değerlendirme */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Brain className="w-6 h-6 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Klinik Değerlendirme</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    {measurementData.clinical && measurementData.clinical.length > 0 ? (
                      <div className="space-y-4">
                        {measurementData.clinical.slice(0, 2).map((clinical: any) => (
                          <div key={clinical.id} className="border rounded-lg p-4 bg-gray-50">
                            <div className="grid grid-cols-1 gap-2 text-sm">
                              {clinical.handGripStrength && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">El Kavrama Gücü:</span>
                                  <span className="font-medium">{clinical.handGripStrength} kg</span>
                                </div>
                              )}
                              {clinical.mobilityLevel && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Mobilite:</span>
                                  <span className="font-medium">{clinical.mobilityLevel}</span>
                                </div>
                              )}
                              {clinical.fatigue && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Yorgunluk:</span>
                                  <span className="font-medium">{clinical.fatigue}</span>
                                </div>
                              )}
                              {clinical.adlScore && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Günlük Yaşam Skoru:</span>
                                  <span className="font-medium">{clinical.adlScore}/100</span>
                                </div>
                              )}
                            </div>
                            <div className="mt-2 text-xs text-gray-500">
                              {new Date(clinical.evaluationDate).toLocaleDateString('tr-TR')}
                            </div>
                            {clinical.clinicalNotes && (
                              <div className="mt-2 text-sm text-gray-600 italic">
                                Not: {clinical.clinicalNotes}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Brain className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">Henüz klinik değerlendirme bulunmuyor</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ölçüm Verileriniz</h3>
                <p className="text-gray-600 mb-4">
                  Diyetisyeniniz tarafından girilen ölçüm verileriniz burada görüntülenecek
                </p>
                <button 
                  onClick={loadMeasurementData}
                  className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  Verileri Yenile
                </button>
              </div>
            )}
          </div>
        )}

        {currentTab === 'appointments' && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Randevularım</h3>
            <p className="text-gray-600">Randevu geçmişi ve planlama modülü yakında eklenecek</p>
          </div>
        )}

        {/* Logout Button */}
        <div className="mt-12 flex justify-end">
          <Link href="/">
            <button className="flex items-center space-x-2 px-6 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200">
              <LogOut className="w-5 h-5" />
              <span>Çıkış Yap</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Add Weight Modal */}
      {showAddWeight && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Kilo Kaydı Ekle</h3>
                <button 
                  onClick={() => setShowAddWeight(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <form onSubmit={handleAddWeight} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kilo (kg) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="20"
                  max="300"
                  value={newWeight.weight}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, weight: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Örn: 75.5"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vücut Yağ Oranı (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="5"
                  max="50"
                  value={newWeight.bodyFat}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, bodyFat: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Örn: 20.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Kas Kütlesi (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="10"
                  max="100"
                  value={newWeight.muscleMass}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, muscleMass: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  placeholder="Örn: 45.2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notlar
                </label>
                <textarea
                  value={newWeight.notes}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  rows={3}
                  placeholder="Ölçüm koşulları, genel durum vb..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddWeight(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-lg hover:from-pink-600 hover:to-orange-500 transition-colors font-medium"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
} 