import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Inquiry, Review } from '../types';
import { workers as initialWorkers, initialInquiries, initialReviews } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (userData: Omit<User, 'id' | 'joinedDate' | 'avatar'>) => boolean;
  logout: () => void;
  inquiries: Inquiry[];
  addInquiry: (inquiry: Omit<Inquiry, 'id'>) => void;
  updateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  reviews: Review[];
  addReview: (review: Omit<Review, 'id'>) => void;
  allWorkers: typeof initialWorkers;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  useEffect(() => {
    const savedUser = localStorage.getItem('owf_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    const savedInquiries = localStorage.getItem('owf_inquiries');
    if (savedInquiries) setInquiries(JSON.parse(savedInquiries));
    const savedReviews = localStorage.getItem('owf_reviews');
    if (savedReviews) setReviews(JSON.parse(savedReviews));
  }, []);

  const login = (email: string, password: string): boolean => {
    // Check workers
    const worker = initialWorkers.find(w => w.email === email && w.password === password);
    if (worker) {
      setUser(worker);
      localStorage.setItem('owf_user', JSON.stringify(worker));
      return true;
    }
    // Check registered customers
    const customers = JSON.parse(localStorage.getItem('owf_customers') || '[]');
    const customer = customers.find((c: User) => c.email === email && c.password === password);
    if (customer) {
      setUser(customer);
      localStorage.setItem('owf_user', JSON.stringify(customer));
      return true;
    }
    return false;
  };

  const register = (userData: Omit<User, 'id' | 'joinedDate' | 'avatar'>): boolean => {
    const allUsers = [...initialWorkers, ...JSON.parse(localStorage.getItem('owf_customers') || '[]')];
    if (allUsers.some(u => u.email === userData.email)) return false;

    const avatars = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-red-500', 'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500'];
    const newUser: User = {
      ...userData,
      id: `c${Date.now()}`,
      joinedDate: new Date().toISOString().split('T')[0],
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
    };

    if (userData.role === 'customer') {
      const customers = JSON.parse(localStorage.getItem('owf_customers') || '[]');
      customers.push(newUser);
      localStorage.setItem('owf_customers', JSON.stringify(customers));
    }

    setUser(newUser);
    localStorage.setItem('owf_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('owf_user');
  };

  const addInquiry = (inquiry: Omit<Inquiry, 'id'>) => {
    const newInquiry = { ...inquiry, id: `i${Date.now()}` };
    const updated = [...inquiries, newInquiry];
    setInquiries(updated);
    localStorage.setItem('owf_inquiries', JSON.stringify(updated));
  };

  const updateInquiryStatus = (id: string, status: Inquiry['status']) => {
    const updated = inquiries.map(i => i.id === id ? { ...i, status } : i);
    setInquiries(updated);
    localStorage.setItem('owf_inquiries', JSON.stringify(updated));
  };

  const addReview = (review: Omit<Review, 'id'>) => {
    const newReview = { ...review, id: `r${Date.now()}` };
    const updated = [...reviews, newReview];
    setReviews(updated);
    localStorage.setItem('owf_reviews', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user, login, register, logout,
      inquiries, addInquiry, updateInquiryStatus,
      reviews, addReview, allWorkers: initialWorkers
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
