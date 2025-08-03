import { LucideIcon } from 'lucide-react';

export interface PatientFormData {
  // Kişisel Bilgiler
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  password: string;
  
  // Antropometrik Ölçümler
  height: string;
  weight: string;
  bmi: string;
  waistCircumference: string;
  hipCircumference: string;
  neckCircumference: string;
  waistToHipRatio: string;
  bodyFatPercentage: string;
  muscleMassPercentage: string;
  idealWeight: string;
  bodySurfaceArea: string;
  
  // Detaylı Çevre Ölçümleri
  upperArmCircumference: string;
  forearmCircumference: string;
  thighCircumference: string;
  calfCircumference: string;
  waistToHeightRatio: string;
  upperArmMuscleCircumference: string;
  
  // Skinfold Ölçümleri
  tricepsSkinfold: string;
  bicepsSkinfold: string;
  subscapularSkinfold: string;
  suprailiacSkinfold: string;
  abdominalSkinfold: string;
  frontThighSkinfold: string;
  medialCalfSkinfold: string;
  sumOf7Skinfolds: string;
  
  // Fiziksel Değerlendirme
  handGripStrengthRight: string;
  handGripStrengthLeft: string;
  postureScore: string;
  bodyType: string;
  
  // Tanita Analizi
  visceralFat: string;
  metabolicAge: string;
  boneMass: string;
  bmr: string;
  dailyCalorieNeed: string;
  bodyWater: string;
  fatMass: string;
  muscleMass: string;
  proteinPercentage: string;
  mineralPercentage: string;
  physiqueRating: string;
  muscleQuality: string;
  
  // Segmental Analiz
  trunkMuscle: string;
  rightArmMuscle: string;
  leftArmMuscle: string;
  rightLegMuscle: string;
  leftLegMuscle: string;
  trunkFat: string;
  rightArmFat: string;
  leftArmFat: string;
  rightLegFat: string;
  leftLegFat: string;
  
  // Biyokimyasal Testler - Lipid Profili
  totalCholesterol: string;
  ldlCholesterol: string;
  hdlCholesterol: string;
  triglycerides: string;
  nonHdlCholesterol: string;
  
  // Biyokimyasal Testler - Kan Şekeri ve İnsülin
  fastingGlucose: string;
  hba1c: string;
  fastingInsulin: string;
  homaIr: string;
  postprandialGlucose: string;
  
  // Biyokimyasal Testler - Böbrek ve Karaciğer
  urea: string;
  creatinine: string;
  ast: string;
  alt: string;
  ggt: string;
  
  // Biyokimyasal Testler - Vitamin ve Mineraller
  vitaminD: string;
  vitaminB12: string;
  folicAcid: string;
  iron: string;
  ferritin: string;
  zinc: string;
  magnesium: string;
  
  // Biyokimyasal Testler - Tiroid
  tsh: string;
  freeT3: string;
  freeT4: string;
  antiTPO: string;
  
  // Biyokimyasal Testler - İnflamasyon
  crp: string;
  esr: string;
  homocysteine: string;
  
  // Test Bilgileri
  testDate: string;
  laboratoryName: string;
  testNotes: string;
  
  // Fiziksel Aktivite
  activityLevel: string;
  exerciseFrequency: string;
  exerciseType: string;
  exerciseDuration: string;
  sportsHistory: string;
  fitnessGoals: string;
  physicalLimitations: string;
  stepCount: string;
  sedentaryHours: string;
  
  // Beslenme
  dietaryRestrictions: string;
  allergies: string;
  foodIntolerances: string;
  supplementsUsed: string;
  waterIntake: string;
  mealFrequency: string;
  snackingHabits: string;
  alcoholConsumption: string;
  caffeineIntake: string;
  foodPreferences: string;
  cookingSkills: string;
  mealPreparation: string;
  eatingOutFrequency: string;
  
  // 3 Günlük Besin Kaydı
  day1Breakfast: string;
  day1Lunch: string;
  day1Dinner: string;
  day1Snacks: string;
  day2Breakfast: string;
  day2Lunch: string;
  day2Dinner: string;
  day2Snacks: string;
  day3Breakfast: string;
  day3Lunch: string;
  day3Dinner: string;
  day3Snacks: string;
  
  // Tıbbi Geçmiş
  chronicDiseases: string;
  surgicalHistory: string;
  currentMedications: string;
  familyHistory: string;
  previousDiets: string;
  weightHistory: string;
  pregnancyHistory: string;
  menstrualCycle: string;
  
  // Yaşam Tarzı
  smokingStatus: string;
  sleepHours: string;
  sleepQuality: string;
  stressLevel: string;
  workSchedule: string;
  occupationalActivity: string;
  
  // Vitamin/Mineral Eksiklikleri ve Takviyeler
  vitaminDeficiencies: string;
  mineralDeficiencies: string;
  currentSupplements: string;
  supplementDuration: string;
  prescribedSupplements: string;
  
  // Psikososyal Faktörler
  stressEating: string;
  emotionalEating: string;
  bodyImage: string;
  socialSupport: string;
  eatingDisorderHistory: string;
  mentalHealthStatus: string;
  motivationLevel: string;
  
  // Sağlık Durumu
  energyLevel: string;
  digestiveIssues: string;
  skinCondition: string;
  jointPain: string;
  headaches: string;
  concentration: string;
  mood: string;
  appetite: string;
  
  // Hedefler
  primaryGoal: string;
  targetWeight: string;
  timeframe: string;
  specificGoals: string;
  motivationFactors: string;
  successMeasures: string;
  expectedOutcomes: string;
  timeFrame: string;
  previousDietAttempts: string;
}

export interface TabConfig {
  id: string;
  label: string;
  color: string;
  icon: LucideIcon;
}

export interface SectionProps {
  formData: PatientFormData;
  handleInputChange: (field: string, value: string) => void;
  onValidationChange?: (isValid: boolean) => void;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
} 