import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Search, MessageSquare, Star, Calendar, MapPin, Phone,
  Mail, Briefcase, IndianRupee, Award, CheckCircle,
  Clock, XCircle
} from 'lucide-react';
import StarRating from '../components/StarRating';
import { skillIcons } from '../data/mockData';

export default function DashboardPage() {
  const { user, inquiries, reviews, allWorkers, updateInquiryStatus } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const isWorker = user.role === 'worker';
  const workerData = allWorkers.find(w => w.id === user.id);

  const myInquiries = isWorker
    ? inquiries.filter(i => i.workerId === user.id)
    : inquiries.filter(i => i.customerId === user.id);

  const myReviews = isWorker
    ? reviews.filter(r => r.workerId === user.id)
    : reviews.filter(r => r.customerId === user.id);

  const pendingInquiries = myInquiries.filter(i => i.status === 'pending').length;

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    accepted: 'bg-blue-100 text-blue-700 border-blue-200',
    rejected: 'bg-red-100 text-red-700 border-red-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <div className={`w-20 h-20 ${user.avatar} rounded-2xl flex items-center justify-center text-white text-2xl font-bold ring-4 ring-white/30 shadow-xl`}>
                {getInitials(user.name)}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-black text-white">{user.name}</h1>
                <p className="text-blue-100 mt-1 capitalize">{isWorker ? '🛠️ Worker Account' : '🔍 Customer Account'}</p>
                <div className="flex flex-wrap gap-3 mt-3 text-sm text-white/80">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {user.location}</span>
                  <span className="flex items-center gap-1"><Phone size={14} /> {user.phone}</span>
                  <span className="flex items-center gap-1"><Mail size={14} /> {user.email}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> Joined {user.joinedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Worker Stats */}
          {isWorker && workerData && (
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-100 border-t border-gray-100">
              {[
                { label: 'Rating', value: workerData.rating.toFixed(1), icon: Star, color: 'text-yellow-500' },
                { label: 'Jobs Done', value: workerData.completedJobs, icon: Briefcase, color: 'text-blue-500' },
                { label: 'Rate', value: `₹${workerData.hourlyRate}/hr`, icon: IndianRupee, color: 'text-green-500' },
                { label: 'Experience', value: `${workerData.experience}yr`, icon: Award, color: 'text-purple-500' },
              ].map(stat => (
                <div key={stat.label} className="p-4 text-center">
                  <stat.icon size={18} className={`${stat.color} mx-auto mb-1`} />
                  <div className="text-lg font-black text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <MessageSquare size={20} className="text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">{myInquiries.length}</div>
                  <div className="text-xs text-gray-500">Total Inquiries</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <Clock size={20} className="text-yellow-600" />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">{pendingInquiries}</div>
                  <div className="text-xs text-gray-500">Pending</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <Star size={20} className="text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">{myReviews.length}</div>
                  <div className="text-xs text-gray-500">Reviews</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/search" className="flex items-center gap-2 w-full px-3 py-2.5 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-lg text-sm font-medium transition-colors">
                  <Search size={16} /> Find Workers
                </Link>
                <Link to="/inquiries" className="flex items-center gap-2 w-full px-3 py-2.5 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-lg text-sm font-medium transition-colors">
                  <MessageSquare size={16} /> View Inquiries
                </Link>
                <Link to="/reviews" className="flex items-center gap-2 w-full px-3 py-2.5 bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-lg text-sm font-medium transition-colors">
                  <Star size={16} /> View Reviews
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Inquiries */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Recent Inquiries</h2>
                <Link to="/inquiries" className="text-sm text-blue-600 font-semibold hover:underline">View All</Link>
              </div>

              {myInquiries.length > 0 ? (
                <div className="space-y-3">
                  {myInquiries.slice(0, 5).map(inquiry => (
                    <div key={inquiry.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-gray-900">
                              {isWorker ? inquiry.customerName : inquiry.workerName}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${statusColors[inquiry.status]}`}>
                              {inquiry.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                            <span>{skillIcons[inquiry.skill] || '🔨'} {inquiry.skill}</span>
                            <span>•</span>
                            <span>{inquiry.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1.5 line-clamp-2">{inquiry.message}</p>
                        </div>
                        {isWorker && inquiry.status === 'pending' && (
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              onClick={() => updateInquiryStatus(inquiry.id, 'accepted')}
                              className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                              title="Accept"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button
                              onClick={() => updateInquiryStatus(inquiry.id, 'rejected')}
                              className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                              title="Reject"
                            >
                              <XCircle size={16} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <MessageSquare size={40} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-400">No inquiries yet</p>
                  {!isWorker && (
                    <Link to="/search" className="inline-flex items-center gap-1 mt-3 text-sm text-blue-600 font-semibold hover:underline">
                      <Search size={14} /> Find Workers
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Recent Reviews */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Recent Reviews</h2>
                <Link to="/reviews" className="text-sm text-blue-600 font-semibold hover:underline">View All</Link>
              </div>

              {myReviews.length > 0 ? (
                <div className="space-y-3">
                  {myReviews.slice(0, 3).map(review => (
                    <div key={review.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-gray-900">
                          {isWorker ? review.customerName : review.workerId}
                        </span>
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                      <StarRating rating={review.rating} size={14} />
                      <p className="text-sm text-gray-600 mt-1.5">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <Star size={40} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-400">No reviews yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
