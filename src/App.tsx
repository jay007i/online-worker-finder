import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SearchPage from './pages/SearchPage';
import WorkerDetailPage from './pages/WorkerDetailPage';
import DashboardPage from './pages/DashboardPage';
import InquiriesPage from './pages/InquiriesPage';
import ReviewsPage from './pages/ReviewsPage';

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 font-[Inter]">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/worker/:id" element={<WorkerDetailPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/inquiries" element={<InquiriesPage />} />
                  <Route path="/reviews" element={<ReviewsPage />} />
                </Routes>
              </>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </HashRouter>
  );
}
