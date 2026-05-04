import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, MessageSquare, CheckCircle, XCircle, Calendar, Filter } from 'lucide-react';
import { skillIcons } from '../data/mockData';
import { useState } from 'react';

export default function InquiriesPage() {
  const { user, inquiries, updateInquiryStatus } = useAuth();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  if (!user) { navigate('/login'); return null; }

  const isWorker = user.role === 'worker';
  const myInquiries = inquiries
    .filter(i => isWorker ? i.workerId === user.id : i.customerId === user.id)
    .filter(i => filterStatus === 'all' ? true : i.status === filterStatus)
    .sort((a, b) => b.date.localeCompare(a.date));

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    accepted: 'bg-blue-100 text-blue-700 border-blue-200',
    rejected: 'bg-red-100 text-red-700 border-red-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
  };

  const statusCounts = {
    all: inquiries.filter(i => isWorker ? i.workerId === user.id : i.customerId === user.id).length,
    pending: inquiries.filter(i => (isWorker ? i.workerId === user.id : i.customerId === user.id) && i.status === 'pending').length,
    accepted: inquiries.filter(i => (isWorker ? i.workerId === user.id : i.customerId === user.id) && i.status === 'accepted').length,
    completed: inquiries.filter(i => (isWorker ? i.workerId === user.id : i.customerId === user.id) && i.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/dashboard" className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <ArrowLeft size={18} className="text-gray-600" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Work Inquiries</h1>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'pending', 'accepted', 'completed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                filterStatus === status
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? <Filter size={14} /> : status === 'pending' ? <MessageSquare size={14} /> : status === 'accepted' ? <CheckCircle size={14} /> : <CheckCircle size={14} />}
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className={`ml-1 px-1.5 py-0.5 rounded-md text-xs ${filterStatus === status ? 'bg-white/20' : 'bg-gray-100'}`}>
                {statusCounts[status]}
              </span>
            </button>
          ))}
        </div>

        {/* Inquiries List */}
        {myInquiries.length > 0 ? (
          <div className="space-y-3">
            {myInquiries.map(inquiry => (
              <div key={inquiry.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-bold text-gray-900">
                        {isWorker ? inquiry.customerName : inquiry.workerName}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColors[inquiry.status]}`}>
                        {inquiry.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                      <span className="flex items-center gap-1">{skillIcons[inquiry.skill] || '🔨'} {inquiry.skill}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {inquiry.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{inquiry.message}</p>
                  </div>

                  {/* Worker Actions */}
                  {isWorker && inquiry.status === 'pending' && (
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        onClick={() => updateInquiryStatus(inquiry.id, 'accepted')}
                        className="flex items-center gap-1.5 px-3 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle size={14} /> Accept
                      </button>
                      <button
                        onClick={() => updateInquiryStatus(inquiry.id, 'rejected')}
                        className="flex items-center gap-1.5 px-3 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <XCircle size={14} /> Reject
                      </button>
                      <button
                        onClick={() => updateInquiryStatus(inquiry.id, 'completed')}
                        className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <CheckCircle size={14} /> Complete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <MessageSquare size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Inquiries Found</h3>
            <p className="text-gray-500 mb-4">
              {filterStatus !== 'all' ? 'No inquiries with this status.' : 'No inquiries yet.'}
            </p>
            {!isWorker && (
              <Link to="/search" className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors">
                Find Workers
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
