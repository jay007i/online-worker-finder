import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { workers, skillIcons, skillColors } from '../data/mockData';
import StarRating from '../components/StarRating';
import {
  MapPin, Phone, Mail, Calendar, Briefcase, IndianRupee,
  CheckCircle, XCircle, ArrowLeft, Send, Star, Clock, Award,
  MessageSquare, Shield, TrendingUp
} from 'lucide-react';

export default function WorkerDetailPage() {
  const { id } = useParams();
  const { user, reviews, addInquiry } = useAuth();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === id);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [sent, setSent] = useState(false);

  if (!worker) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Worker Not Found</h2>
          <Link to="/search" className="text-blue-600 font-semibold hover:underline">← Back to Search</Link>
        </div>
      </div>
    );
  }

  const workerReviews = reviews.filter(r => r.workerId === worker.id);
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    addInquiry({
      customerId: user.id,
      customerName: user.name,
      workerId: worker.id,
      workerName: worker.name,
      message,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      skill: selectedSkill || worker.skills[0],
    });
    setSent(true);
    setTimeout(() => { setShowInquiryForm(false); setSent(false); setMessage(''); }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link to="/search" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition-colors">
            <ArrowLeft size={14} /> Back to Search
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className={`relative bg-gradient-to-r ${skillColors[worker.skills[0]] || 'from-blue-500 to-indigo-600'} rounded-2xl overflow-hidden`}>
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative p-8">
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className={`w-20 h-20 ${worker.avatar} rounded-2xl flex items-center justify-center text-white text-2xl font-bold ring-4 ring-white/30 shadow-xl`}>
                    {getInitials(worker.name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h1 className="text-2xl sm:text-3xl font-black text-white">{worker.name}</h1>
                      {worker.available ? (
                        <span className="flex items-center gap-1 px-3 py-1 bg-green-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                          <CheckCircle size={12} /> Available
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-1 bg-gray-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                          <XCircle size={12} /> Busy
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-2 text-white/90">
                      <MapPin size={16} />
                      <span className="text-sm font-medium">{worker.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {worker.skills.map(skill => (
                        <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-lg text-sm font-semibold text-white">
                          {skillIcons[skill]} {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Rating', value: worker.rating.toFixed(1), icon: Star, color: 'text-yellow-500' },
                { label: 'Experience', value: `${worker.experience}yr`, icon: Award, color: 'text-blue-500' },
                { label: 'Jobs Done', value: worker.completedJobs, icon: TrendingUp, color: 'text-green-500' },
                { label: 'Reviews', value: worker.reviewCount, icon: MessageSquare, color: 'text-purple-500' },
              ].map(stat => (
                <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-200 text-center">
                  <stat.icon size={20} className={`${stat.color} mx-auto mb-1`} />
                  <div className="text-xl font-black text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">About</h2>
              <p className="text-gray-600 leading-relaxed">{worker.bio}</p>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Reviews ({workerReviews.length})
              </h2>
              {workerReviews.length > 0 ? (
                <div className="space-y-4">
                  {workerReviews.map(review => (
                    <div key={review.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {review.customerName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{review.customerName}</span>
                        </div>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar size={12} /> {review.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <StarRating rating={review.rating} size={14} />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8">No reviews yet for this worker.</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rate Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="text-center mb-4">
                <div className="text-4xl font-black text-gray-900">
                  ₹{worker.hourlyRate}
                  <span className="text-lg font-medium text-gray-400">/hr</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">Hourly Rate</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-gray-400" />
                  <span className="text-gray-700">{worker.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-gray-400" />
                  <span className="text-gray-700">{worker.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-gray-700">Joined {worker.joinedDate}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield size={16} className="text-gray-400" />
                  <span className="text-gray-700">Verified Worker</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (!user) { navigate('/login'); return; }
                  setShowInquiryForm(!showInquiryForm);
                }}
                className="w-full mt-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 flex items-center justify-center gap-2 transition-all"
              >
                <Send size={18} /> Send Inquiry
              </button>
            </div>

            {/* Inquiry Form */}
            {showInquiryForm && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                {sent ? (
                  <div className="text-center py-6">
                    <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-gray-900">Inquiry Sent!</h3>
                    <p className="text-sm text-gray-500 mt-1">The worker will respond shortly.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Send Work Inquiry</h3>
                    <form onSubmit={handleSendInquiry} className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Service Required</label>
                        <select
                          value={selectedSkill}
                          onChange={(e) => setSelectedSkill(e.target.value)}
                          className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select service</option>
                          {worker.skills.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          rows={4}
                          className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                          placeholder="Describe your requirements..."
                          required
                        />
                      </div>
                      <button type="submit" className="w-full py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                        <Send size={16} /> Send Inquiry
                      </button>
                    </form>
                  </>
                )}
              </div>
            )}

            {/* Quick Info */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-3">Quick Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={16} className="text-gray-400" />
                  <span>Usually responds within 30 min</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase size={16} className="text-gray-400" />
                  <span>{worker.completedJobs} jobs completed</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <IndianRupee size={16} className="text-gray-400" />
                  <span>₹{worker.hourlyRate}/hr starting rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
