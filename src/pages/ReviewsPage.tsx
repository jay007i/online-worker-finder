import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Star, Plus, Calendar, Send } from 'lucide-react';
import StarRating from '../components/StarRating';
import { workers, skillIcons } from '../data/mockData';

export default function ReviewsPage() {
  const { user, reviews, addReview, inquiries } = useAuth();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);

  if (!user) { navigate('/login'); return null; }

  const isWorker = user.role === 'worker';
  const myReviews = reviews
    .filter(r => isWorker ? r.workerId === user.id : true)
    .sort((a, b) => b.date.localeCompare(a.date));

  // Workers the customer has interacted with (for review form)
  const completedInquiries = inquiries.filter(i => i.customerId === user.id && i.status === 'completed');
  const reviewableWorkers = [...new Map(completedInquiries.map(i => [i.workerId, i.workerName])).entries()];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const worker = workers.find(w => w.id === selectedWorker);
    if (!worker) return;
    addReview({
      customerId: user.id,
      customerName: user.name,
      workerId: selectedWorker,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0],
    });
    setSent(true);
    setTimeout(() => {
      setShowForm(false);
      setSent(false);
      setRating(0);
      setComment('');
      setSelectedWorker('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <ArrowLeft size={18} className="text-gray-600" />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Reviews</h1>
          </div>
          {!isWorker && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
            >
              <Plus size={16} /> Write Review
            </button>
          )}
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
            {sent ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Send size={28} className="text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Review Submitted!</h3>
                <p className="text-sm text-gray-500 mt-1">Thank you for your feedback.</p>
              </div>
            ) : (
              <>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Write a Review</h3>
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Worker</label>
                    <select
                      value={selectedWorker}
                      onChange={(e) => setSelectedWorker(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Select a worker</option>
                      {reviewableWorkers.map(([id, name]) => (
                        <option key={id} value={id}>{name}</option>
                      ))}
                      {reviewableWorkers.length === 0 && (
                        <option disabled>No completed inquiries yet</option>
                      )}
                    </select>
                    {reviewableWorkers.length === 0 && (
                      <p className="text-xs text-gray-400 mt-1">You can review workers after completing an inquiry.</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Rating</label>
                    <StarRating rating={rating} size={24} interactive onChange={setRating} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Comment</label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder="Share your experience..."
                      required
                    />
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" disabled={rating === 0} className="flex-1 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
                      <Send size={16} /> Submit Review
                    </button>
                    <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}

        {/* Reviews List */}
        {myReviews.length > 0 ? (
          <div className="space-y-3">
            {myReviews.map(review => {
              const worker = workers.find(w => w.id === review.workerId);
              return (
                <div key={review.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 ${worker?.avatar || 'bg-gray-400'} rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                      {worker ? worker.name.split(' ').map(n => n[0]).join('') : '?'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div>
                          <h3 className="font-bold text-gray-900">
                            {isWorker ? review.customerName : (worker?.name || 'Unknown Worker')}
                          </h3>
                          {!isWorker && worker && (
                            <span className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                              {skillIcons[worker.skills[0]]} {worker.skills[0]} • {worker.location}
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <StarRating rating={review.rating} size={14} />
                          <span className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                            <Calendar size={11} /> {review.date}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed mt-2">{review.comment}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <Star size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Reviews Yet</h3>
            <p className="text-gray-500">
              {isWorker ? 'You haven\'t received any reviews yet.' : 'You haven\'t written any reviews yet.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
