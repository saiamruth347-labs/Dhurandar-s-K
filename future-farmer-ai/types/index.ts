// User types
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  location?: string;
  crops?: string[];
  createdAt: Date;
}

// Chat types
export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  language?: "en" | "te";
}

export interface Conversation {
  id: string;
  userId: string;
  messages: Message[];
  title?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Weather types
export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  pressure: number;
  visibility: number;
}

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
  rain?: number;
}

// Market types
export interface CropPrice {
  id: string;
  cropName: string;
  price: number;
  unit: string;
  market: string;
  change: number;
  changePercent: number;
  lastUpdated: Date;
}

// Calculator types
export interface CostInput {
  cropType: string;
  landArea: number;
  landUnit: "acre" | "hectare" | "bigha";
  seedCost: number;
  fertilizerCost: number;
  pesticideCost: number;
  laborCost: number;
  irrigationCost: number;
  otherCosts: number;
}

export interface CostResult {
  totalCost: number;
  expectedYield: number;
  expectedRevenue: number;
  expectedProfit: number;
  profitMargin: number;
  breakEvenPrice: number;
}

// Disease detection types
export interface DiseaseDetectionResult {
  disease: string;
  confidence: number;
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
}

// Marketplace types
export interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  cropName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  location: string;
  description?: string;
  images?: string[];
  isAvailable: boolean;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Navigation types
export interface NavItem {
  title: string;
  href: string;
  icon: string;
  description?: string;
}
