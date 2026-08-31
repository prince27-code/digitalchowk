export type Language = 'en' | 'hi' | 'mr' | 'gu';
export type UserRole = 'hirer' | 'worker';

export interface Worker {
  id: string;
  name: string;
  hindiName?: string;
  marathiName?: string;
  profession: string;
  dailyRate: number;
  overtimeRate: number;
  experience: number;
  location: string;
  standLocation: string;
  rating: number;
  reviewCount: number;
  skills: string[];
  isAvailableToday: boolean;
  phone: string;
  whatsapp: string;
  avatar: string;
  isAadhaarVerified: boolean;
  isSkillTested: boolean;
  hasSafetyKit: boolean;
  languagesSpoken: string[];
  portfolioImages: string[];
  bio: string;
  completedJobsCount: number;
}

export interface BookingRequest {
  id: string;
  workerId?: string;
  workerName?: string;
  workerProfession?: string;
  workerPhone?: string;
  workerAvatar?: string;
  trade: string;
  workerCount: number;
  workDate: string;
  timing: string;
  siteAddress: string;
  locality: string;
  dailyWageOffer: number;
  totalDays: number;
  providesChaiMeals: boolean;
  notes: string;
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
  employerName: string;
  employerPhone: string;
  ratingGiven?: number;
  reviewGiven?: string;
  totalWagePaid?: number;
}

export interface MandiRate {
  trade: string;
  skilledLevel: 'Skilled' | 'Semi-Skilled' | 'Unskilled';
  minRate: number;
  maxRate: number;
  unit: string;
  overtime: string;
  halfDay: string;
}

export interface Category {
  name: string;
  hindiName: string;
  marathiName: string;
  icon: string;
  avgDailyRate: number;
  availableCount: number;
}

export interface EstimateItem {
  summary: string;
  estimatedDurationDays: number;
  requiredWorkers: {
    trade: string;
    count: number;
    dailyRatePerWorker: number;
    totalDays: number;
    roleDescription: string;
  }[];
  estimatedLabourCostTotal: number;
  estimatedMaterialCostTotal: number;
  grandTotal: number;
  materialsNeeded: {
    name: string;
    approxQuantity: string;
    approxCost: number;
  }[];
  safetyPrecautions: string[];
  chowkHiringTips: string[];
  recommendedArrivalTimeToHire: string;
}

export type View = 'home' | 'browse' | 'rates' | 'requests' | 'profile' | 'worker-detail';
