export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'worker';
  phone: string;
  location: string;
  avatar: string;
  joinedDate: string;
}

export interface Worker extends User {
  role: 'worker';
  skills: string[];
  bio: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  available: boolean;
  experience: number;
  completedJobs: number;
  portfolio: string[];
}

export interface Inquiry {
  id: string;
  customerId: string;
  customerName: string;
  workerId: string;
  workerName: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  date: string;
  skill: string;
}

export interface Review {
  id: string;
  customerId: string;
  customerName: string;
  workerId: string;
  rating: number;
  comment: string;
  date: string;
}

export type Page = 'home' | 'login' | 'register' | 'search' | 'worker' | 'dashboard' | 'profile' | 'inquiries' | 'reviews';
