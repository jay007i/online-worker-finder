import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Worker, Inquiry, Review } from '../types';
import { workers as initialWorkers } from '../data/mockData';

const API_BASE = 'http://localhost:8080/api';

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
  allWorkers: Worker[];
  backendOnline: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [allWorkers, setAllWorkers] = useState<Worker[]>(initialWorkers);
  const [backendOnline, setBackendOnline] = useState(false);

  // Try to load data from backend, fall back to mockData/localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('owf_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    // Try connecting to Java backend
    fetch(`${API_BASE}/workers`)
      .then(res => res.json())
      .then((data: Worker[]) => {
        if (data && data.length > 0) {
          setAllWorkers(data);
          setBackendOnline(true);
          console.log('✅ Connected to Java backend!');
        }
      })
      .catch(() => {
        console.warn('⚠️ Java backend not reachable. Using local mock data.');
        setAllWorkers(initialWorkers);
      });

    fetch(`${API_BASE}/inquiries`)
      .then(res => res.json())
      .then((data: Inquiry[]) => {
        if (data && data.length >= 0) setInquiries(data);
      })
      .catch(() => {
        const savedInquiries = localStorage.getItem('owf_inquiries');
        if (savedInquiries) setInquiries(JSON.parse(savedInquiries));
      });

    fetch(`${API_BASE}/reviews`)
      .then(res => res.json())
      .then((data: Review[]) => {
        if (data && data.length >= 0) setReviews(data);
      })
      .catch(() => {
        const savedReviews = localStorage.getItem('owf_reviews');
        if (savedReviews) setReviews(JSON.parse(savedReviews));
      });
  }, []);

  const login = (email: string, password: string): boolean => {
    const worker = allWorkers.find(w => w.email === email && w.password === password);
    if (worker) {
      setUser(worker);
      localStorage.setItem('owf_user', JSON.stringify(worker));
      return true;
    }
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
    const allUsers = [...allWorkers, ...JSON.parse(localStorage.getItem('owf_customers') || '[]')];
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

  const addInquiry = async (inquiry: Omit<Inquiry, 'id'>) => {
    const newInquiry = { ...inquiry, id: `i${Date.now()}` };
    if (backendOnline) {
      try {
        const res = await fetch(`${API_BASE}/inquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newInquiry),
        });
        const saved = await res.json();
        setInquiries(prev => [...prev, saved]);
        return;
      } catch { /* fallback */ }
    }
    const updated = [...inquiries, newInquiry];
    setInquiries(updated);
    localStorage.setItem('owf_inquiries', JSON.stringify(updated));
  };

  const updateInquiryStatus = async (id: string, status: Inquiry['status']) => {
    if (backendOnline) {
      try {
        await fetch(`${API_BASE}/inquiries/${id}/status`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status }),
        });
      } catch { /* fallback */ }
    }
    const updated = inquiries.map(i => i.id === id ? { ...i, status } : i);
    setInquiries(updated);
    localStorage.setItem('owf_inquiries', JSON.stringify(updated));
  };

  const addReview = async (review: Omit<Review, 'id'>) => {
    const newReview = { ...review, id: `r${Date.now()}` };
    if (backendOnline) {
      try {
        const res = await fetch(`${API_BASE}/reviews`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReview),
        });
        const saved = await res.json();
        setReviews(prev => [...prev, saved]);
        return;
      } catch { /* fallback */ }
    }
    const updated = [...reviews, newReview];
    setReviews(updated);
    localStorage.setItem('owf_reviews', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user, login, register, logout,
      inquiries, addInquiry, updateInquiryStatus,
      reviews, addReview, allWorkers, backendOnline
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
