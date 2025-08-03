import React, { useState } from 'react';
import { 
  User, Scale, Activity, Beaker, Dumbbell, 
  Utensils, Heart, Cigarette, AlertTriangle, 
  Pill, Brain, Shield, Target, ArrowLeft, 
  ArrowRight, Save 
} from 'lucide-react';
import { PatientFormData, TabConfig } from './types/PatientFormTypes';
import { PersonalInfoSection } from './sections/PersonalInfoSection';
import { AnthropometricSection } from './sections/AnthropometricSection';
import { TanitaAnalysisSection } from './sections/TanitaAnalysisSection';
import { BiochemicalSection } from './sections/BiochemicalSection';
import { ActivitySection } from './sections/ActivitySection';
import { NutritionSection } from './sections/NutritionSection';
import { MedicalSection } from './sections/MedicalSection';
import { LifestyleSection } from './sections/LifestyleSection';
import { AllergiesSection } from './sections/AllergiesSection';
import { VitaminsSection } from './sections/VitaminsSection';
import { PsychosocialSection } from './sections/PsychosocialSection';
import { HealthSection } from './sections/HealthSection';
import { GoalsSection } from './sections/GoalsSection';

export default function PatientRegistration() {
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState<PatientFormData>({
    // Kişisel Bilgiler
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    password: '',
    
    // Antropometrik Ölçümler
    height: '',
    weight: '',
    bmi: '',
    waistCircumference: '',
    hipCircumference: '',
    neckCircumference: '',
    waistToHipRatio: '',
    bodyFatPercentage: '',
    muscleMassPercentage: '',
    idealWeight: '',
    bodySurfaceArea: '',
    
    // Detaylı Çevre Ölçümleri
    upperArmCircumference: '',
    forearmCircumference: '',
    thighCircumference: '',
    calfCircumference: '',
    waistToHeightRatio: '',
    upperArmMuscleCircumference: '',
    
    // Skinfold Ölçümleri
    tricepsSkinfold: '',
    bicepsSkinfold: '',
    subscapularSkinfold: '',
    suprailiacSkinfold: '',
    abdominalSkinfold: '',
    frontThighSkinfold: '',
    medialCalfSkinfold: '',
    sumOf7Skinfolds: '',
    
    // Fiziksel Değerlendirme
    handGripStrengthRight: '',
    handGripStrengthLeft: '',
    postureScore: '',
    bodyType: '',
    
    // Tanita Analizi
    visceralFat: '',
    metabolicAge: '',
    boneMass: '',
    bmr: '',
    dailyCalorieNeed: '',
    bodyWater: '',
    fatMass: '',
    muscleMass: '',
    proteinPercentage: '',
    mineralPercentage: '',
    physiqueRating: '',
    muscleQuality: '',
    
    // Segmental Analiz
    trunkMuscle: '',
    rightArmMuscle: '',
    leftArmMuscle: '',
    rightLegMuscle: '',
    leftLegMuscle: '',
    trunkFat: '',
    rightArmFat: '',
    leftArmFat: '',
    rightLegFat: '',
    leftLegFat: '',
    
    // Biyokimyasal Testler - Lipid Profili
    totalCholesterol: '',
    ldlCholesterol: '',
    hdlCholesterol: '',
    triglycerides: '',
    nonHdlCholesterol: '',
    
    // Biyokimyasal Testler - Kan Şekeri ve İnsülin
    fastingGlucose: '',
    hba1c: '',
    fastingInsulin: '',
    homaIr: '',
    postprandialGlucose: '',
    
    // Biyokimyasal Testler - Böbrek ve Karaciğer
    urea: '',
    creatinine: '',
    ast: '',
    alt: '',
    ggt: '',
    
    // Biyokimyasal Testler - Vitamin ve Mineraller
    vitaminD: '',
    vitaminB12: '',
    folicAcid: '',
    iron: '',
    ferritin: '',
    zinc: '',
    magnesium: '',
    
    // Biyokimyasal Testler - Tiroid
    tsh: '',
    freeT3: '',
    freeT4: '',
    antiTPO: '',
    
    // Biyokimyasal Testler - İnflamasyon
    crp: '',
    esr: '',
    homocysteine: '',
    
    // Test Bilgileri
    testDate: '',
    laboratoryName: '',
    testNotes: '',
    
    // Fiziksel Aktivite
    activityLevel: '',
    exerciseFrequency: '',
    exerciseType: '',
    exerciseDuration: '',
    sportsHistory: '',
    fitnessGoals: '',
    physicalLimitations: '',
    stepCount: '',
    sedentaryHours: '',
    
    // Beslenme
    dietaryRestrictions: '',
    allergies: '',
    foodIntolerances: '',
    supplementsUsed: '',
    waterIntake: '',
    mealFrequency: '',
    snackingHabits: '',
    alcoholConsumption: '',
    caffeineIntake: '',
    foodPreferences: '',
    cookingSkills: '',
    mealPreparation: '',
    eatingOutFrequency: '',
    
    // 3 Günlük Besin Kaydı
    day1Breakfast: '',
    day1Lunch: '',
    day1Dinner: '',
    day1Snacks: '',
    day2Breakfast: '',
    day2Lunch: '',
    day2Dinner: '',
    day2Snacks: '',
    day3Breakfast: '',
    day3Lunch: '',
    day3Dinner: '',
    day3Snacks: '',
    
    // Tıbbi Geçmiş
    chronicDiseases: '',
    surgicalHistory: '',
    currentMedications: '',
    familyHistory: '',
    previousDiets: '',
    weightHistory: '',
    pregnancyHistory: '',
    menstrualCycle: '',
    
    // Yaşam Tarzı
    smokingStatus: '',
    sleepHours: '',
    sleepQuality: '',
    stressLevel: '',
    workSchedule: '',
    occupationalActivity: '',
    
    // Vitamin/Mineral Eksiklikleri ve Takviyeler
    vitaminDeficiencies: '',
    mineralDeficiencies: '',
    currentSupplements: '',
    supplementDuration: '',
    prescribedSupplements: '',
    
    // Psikososyal Faktörler
    stressEating: '',
    emotionalEating: '',
    bodyImage: '',
    socialSupport: '',
    eatingDisorderHistory: '',
    mentalHealthStatus: '',
    motivationLevel: '',
    
    // Sağlık Durumu
    energyLevel: '',
    digestiveIssues: '',
    skinCondition: '',
    jointPain: '',
    headaches: '',
    concentration: '',
    mood: '',
    appetite: '',
    
    // Hedefler
    primaryGoal: '',
    targetWeight: '',
    timeframe: '',
    specificGoals: '',
    motivationFactors: '',
    successMeasures: '',
    expectedOutcomes: '',
    timeFrame: '',
    previousDietAttempts: '',
  });

  const tabs: TabConfig[] = [
    { id: 'personal', label: '👤 Kişisel Bilgiler', color: 'from-blue-400 to-indigo-500', icon: User },
    { id: 'anthropometric', label: '📏 Antropometrik', color: 'from-emerald-400 to-teal-500', icon: Scale },
    { id: 'tanita', label: '⚡ Tanita Analizi', color: 'from-purple-400 to-indigo-500', icon: Activity },
    { id: 'biochemical', label: '🧪 Biyokimyasal', color: 'from-red-400 to-pink-500', icon: Beaker },
    { id: 'activity', label: '🏃 Fiziksel Aktivite', color: 'from-orange-400 to-red-500', icon: Dumbbell },
    { id: 'nutrition', label: '🍎 Beslenme', color: 'from-indigo-400 to-purple-500', icon: Utensils },
    { id: 'medical', label: '❤️ Tıbbi Durum', color: 'from-pink-400 to-rose-500', icon: Heart },
    { id: 'lifestyle', label: '💻 Yaşam Tarzı', color: 'from-teal-400 to-cyan-500', icon: Cigarette },
    { id: 'allergies', label: '🚨 Alerjiler', color: 'from-yellow-400 to-orange-500', icon: AlertTriangle },
    { id: 'vitamins', label: '💊 Vitamin/Mineral', color: 'from-green-400 to-emerald-500', icon: Pill },
    { id: 'psychosocial', label: '🧠 Psikososyal', color: 'from-violet-400 to-purple-500', icon: Brain },
    { id: 'health', label: '🛡️ Sağlık Durumu', color: 'from-cyan-400 to-blue-500', icon: Shield },
    { id: 'goals', label: '🎯 Hedefler', color: 'from-rose-400 to-pink-500', icon: Target },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // BMI calculation
      if ((field === 'height' || field === 'weight') && newData.height && newData.weight) {
        const height = parseFloat(newData.height) / 100; // Convert cm to meters
        const weight = parseFloat(newData.weight);
        if (height > 0 && weight > 0) {
          const bmi = (weight / (height * height)).toFixed(1);
          newData.bmi = bmi;
        }
      }
      
      // Waist to hip ratio calculation
      if ((field === 'waistCircumference' || field === 'hipCircumference') && newData.waistCircumference && newData.hipCircumference) {
        const waist = parseFloat(newData.waistCircumference);
        const hip = parseFloat(newData.hipCircumference);
        if (waist > 0 && hip > 0) {
          const ratio = (waist / hip).toFixed(2);
          newData.waistToHipRatio = ratio;
        }
      }
      
      // Waist to height ratio calculation
      if ((field === 'waistCircumference' || field === 'height') && newData.waistCircumference && newData.height) {
        const waist = parseFloat(newData.waistCircumference);
        const height = parseFloat(newData.height);
        if (waist > 0 && height > 0) {
          const ratio = (waist / height).toFixed(2);
          newData.waistToHeightRatio = ratio;
        }
      }
      
      // BMR calculation
      if ((field === 'height' || field === 'weight' || field === 'dateOfBirth' || field === 'gender') && newData.height && newData.weight && newData.dateOfBirth && newData.gender) {
        const height = parseFloat(newData.height);
        const weight = parseFloat(newData.weight);
        const birthDate = new Date(newData.dateOfBirth);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        
        if (height > 0 && weight > 0 && age > 0) {
          let bmr;
          if (newData.gender === 'male') {
            bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
          } else {
            bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
          }
          newData.bmr = Math.round(bmr).toString();
        }
      }
      
      // Daily calorie need calculation
      if ((field === 'activityLevel' || field === 'bmr') && newData.bmr && newData.activityLevel) {
        const bmr = parseFloat(newData.bmr);
        const activityMultipliers: Record<string, number> = {
          'sedentary': 1.2,
          'light': 1.375,
          'moderate': 1.55,
          'active': 1.725,
          'very-active': 1.9
        };
        
        const multiplier = activityMultipliers[newData.activityLevel] || 1.2;
        newData.dailyCalorieNeed = Math.round(bmr * multiplier).toString();
      }

      // 7 Skinfold measurements sum calculation
      const skinfoldFields = ['tricepsSkinfold', 'bicepsSkinfold', 'subscapularSkinfold', 'suprailiacSkinfold', 'abdominalSkinfold', 'frontThighSkinfold', 'medialCalfSkinfold'];
      if (skinfoldFields.includes(field)) {
        const sum = skinfoldFields.reduce((total, fieldName) => {
          const value = parseFloat(newData[fieldName as keyof typeof newData] as string) || 0;
          return total + value;
        }, 0);
        
        if (sum > 0) {
          newData.sumOf7Skinfolds = sum.toFixed(1);
        }
      }

      // Body fat percentage calculation from skinfolds (Jackson-Pollock 7-site formula)
      if (skinfoldFields.includes(field) && newData.sumOf7Skinfolds && newData.gender && newData.dateOfBirth) {
        const sum = parseFloat(newData.sumOf7Skinfolds);
        const birthDate = new Date(newData.dateOfBirth);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        
        if (sum > 0 && age > 0) {
          let bodyFat;
          if (newData.gender === 'male') {
            // Jackson-Pollock 7-site formula for men
            const density = 1.112 - (0.00043499 * sum) + (0.00000055 * sum * sum) - (0.00028826 * age);
            bodyFat = ((4.95 / density) - 4.5) * 100;
          } else {
            // Jackson-Pollock 7-site formula for women
            const density = 1.097 - (0.00046971 * sum) + (0.00000056 * sum * sum) - (0.00012828 * age);
            bodyFat = ((4.95 / density) - 4.5) * 100;
          }
          
          if (bodyFat > 0 && bodyFat < 60) {
            newData.bodyFatPercentage = bodyFat.toFixed(1);
          }
        }
      }

      // Upper arm muscle circumference calculation
      if ((field === 'upperArmCircumference' || field === 'tricepsSkinfold') && newData.upperArmCircumference && newData.tricepsSkinfold) {
        const armCirc = parseFloat(newData.upperArmCircumference);
        const triceps = parseFloat(newData.tricepsSkinfold);
        
        if (armCirc > 0 && triceps > 0) {
          const muscleCirc = armCirc - (Math.PI * triceps / 10);
          newData.upperArmMuscleCircumference = muscleCirc.toFixed(1);
        }
      }

      // Metabolic age calculation (simplified estimation based on BMR comparison)
      if ((field === 'bmr' || field === 'dateOfBirth' || field === 'gender') && newData.bmr && newData.dateOfBirth && newData.gender) {
        const currentBMR = parseFloat(newData.bmr);
        const birthDate = new Date(newData.dateOfBirth);
        const actualAge = new Date().getFullYear() - birthDate.getFullYear();
        
        if (currentBMR > 0 && actualAge > 0) {
          // Calculate average BMR for age group (simplified estimation)
          let averageBMR;
          if (newData.gender === 'male') {
            averageBMR = 1800 - (actualAge - 25) * 10; // Approximate decline
          } else {
            averageBMR = 1400 - (actualAge - 25) * 8; // Approximate decline
          }
          
          // Estimate metabolic age based on BMR difference
          const bmrDifference = currentBMR - averageBMR;
          const metabolicAge = Math.max(18, Math.min(80, actualAge - Math.round(bmrDifference / 10)));
          newData.metabolicAge = metabolicAge.toString();
        }
      }

      // Ideal weight calculations (multiple formulas)
      if ((field === 'height' || field === 'gender') && newData.height && newData.gender) {
        const height = parseFloat(newData.height);
        
        if (height > 0) {
          let idealWeight;
          if (newData.gender === 'male') {
            // Devine formula for men: 50 kg + 2.3 kg for each inch over 5 feet
            idealWeight = 50 + 2.3 * Math.max(0, ((height - 152.4) / 2.54));
          } else {
            // Devine formula for women: 45.5 kg + 2.3 kg for each inch over 5 feet
            idealWeight = 45.5 + 2.3 * Math.max(0, ((height - 152.4) / 2.54));
          }
          
          newData.idealWeight = Math.round(idealWeight).toString();
        }
      }

      // Body Surface Area (Mosteller formula)
      if ((field === 'height' || field === 'weight') && newData.height && newData.weight) {
        const height = parseFloat(newData.height);
        const weight = parseFloat(newData.weight);
        
        if (height > 0 && weight > 0) {
          // Mosteller formula: BSA (m²) = √[(height(cm) × weight(kg)) / 3600]
          const bsa = Math.sqrt((height * weight) / 3600);
          newData.bodySurfaceArea = bsa.toFixed(2);
        }
      }
      
      return newData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/patients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Danışan kaydı başarıyla oluşturuldu!');
        // Reset form or redirect
      } else {
        throw new Error('Kayıt işlemi başarısız');
      }
    } catch (error) {
      console.error('Hata:', error);
      alert('Bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const nextTab = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
      // Sayfa en üstüne kaydır
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevTab = () => {
    const currentIndex = tabs.findIndex(tab => tab.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1].id);
      // Sayfa en üstüne kaydır
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderTabContent = () => {
    const commonProps = {
      formData,
      handleInputChange,
    };

    switch (activeTab) {
      case 'personal':
        return <PersonalInfoSection {...commonProps} />;
      case 'anthropometric':
        return <AnthropometricSection {...commonProps} />;
      case 'tanita':
        return <TanitaAnalysisSection {...commonProps} />;
      case 'biochemical':
        return <BiochemicalSection {...commonProps} />;
      case 'activity':
        return <ActivitySection {...commonProps} />;
      case 'nutrition':
        return <NutritionSection {...commonProps} />;
      case 'medical':
        return <MedicalSection {...commonProps} />;
      case 'lifestyle':
        return <LifestyleSection {...commonProps} />;
      case 'allergies':
        return <AllergiesSection {...commonProps} />;
      case 'vitamins':
        return <VitaminsSection {...commonProps} />;
      case 'psychosocial':
        return <PsychosocialSection {...commonProps} />;
      case 'health':
        return <HealthSection {...commonProps} />;
      case 'goals':
        return <GoalsSection {...commonProps} />;
      default:
        return (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-600 mb-3">
              {tabs.find(tab => tab.id === activeTab)?.label} Bölümü
            </h3>
            <p className="text-gray-500 text-lg">
              Bu bölüm yakında eklenecek. Şu an mevcut olan bölümler:
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">Kişisel Bilgiler</span>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">Antropometrik</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Tanita Analizi</span>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">Biyokimyasal</span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">Fiziksel Aktivite</span>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">Beslenme</span>
              <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">Tıbbi Durum</span>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm">Yaşam Tarzı</span>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">Alerjiler</span>
              <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm">Hedefler</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              🏥 Danışan Kayıt Sistemi
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kapsamlı danışan değerlendirme ve kayıt platformu
            </p>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 border border-gray-200">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 mb-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 min-h-[60px] sm:min-h-[50px] ${
                      activeTab === tab.id
                        ? `bg-gradient-to-r ${tab.color} text-white shadow-lg transform scale-105`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="text-center leading-tight">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="min-h-96">
              {renderTabContent()}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={prevTab}
                disabled={activeTab === tabs[0].id}
                className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Önceki
              </button>

              <div className="flex gap-4">
                {activeTab === tabs[tabs.length - 1].id && (
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg"
                  >
                    <Save className="w-4 h-4" />
                    Kaydı Tamamla
                  </button>
                )}
                
                <button
                  type="button"
                  onClick={nextTab}
                  disabled={activeTab === tabs[tabs.length - 1].id}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Sonraki
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
} 