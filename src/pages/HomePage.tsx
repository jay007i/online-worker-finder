import { Link } from 'react-router-dom';
import { Search, Shield, Star, Clock, ArrowRight, Users, CheckCircle, Zap } from 'lucide-react';
import { SKILLS, skillIcons, skillColors, workers } from '../data/mockData';
import WorkerCard from '../components/WorkerCard';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  const topWorkers = [...workers].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-100/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200 text-sm font-medium text-blue-700 mb-6 shadow-sm">
              <Zap size={16} className="text-yellow-500" />
              Trusted by 10,000+ customers across India
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
              Find Skilled{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Local Workers
              </span>
              {' '}Near You
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Connect with verified electricians, plumbers, carpenters, tutors, and more.
              Book reliable professionals in minutes, not hours.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/search" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-200">
                <Search size={20} /> Find Workers Now
              </Link>
              {!user && (
                <Link to="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200">
                  Register as Worker <ArrowRight size={20} />
                </Link>
              )}
            </div>

            {/* Quick Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: 'Skilled Workers', value: '500+', icon: Users },
                { label: 'Happy Customers', value: '10K+', icon: CheckCircle },
                { label: 'Cities Covered', value: '15+', icon: Star },
                { label: 'Avg Response', value: '30min', icon: Clock },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-sm">
                  <stat.icon size={20} className="text-blue-600 mx-auto mb-1" />
                  <div className="text-2xl font-black text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills / Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
            <p className="mt-2 text-gray-500">Find the right professional for your needs</p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-3">
            {SKILLS.map(skill => (
              <Link
                key={skill}
                to={`/search?skill=${skill}`}
                className="group flex flex-col items-center gap-2 p-4 bg-gray-50 hover:bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skillColors[skill]} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                  {skillIcons[skill] || '🔨'}
                </div>
                <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{skill}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Top Workers */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Top Rated Workers</h2>
              <p className="mt-2 text-gray-500">Highest rated professionals on our platform</p>
            </div>
            <Link to="/search" className="hidden sm:inline-flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topWorkers.map(worker => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link to="/search" className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              View All Workers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-2 text-gray-500">Get your work done in 3 simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Search Workers', desc: 'Browse workers by skill, location, and rating to find the perfect match for your needs.', icon: Search, color: 'from-blue-500 to-blue-600' },
              { step: '02', title: 'Send Inquiry', desc: 'View worker profiles, read reviews, and send a work inquiry with your requirements.', icon: Shield, color: 'from-indigo-500 to-indigo-600' },
              { step: '03', title: 'Get Work Done', desc: 'Connect with the worker, get the job done, and leave a review to help others.', icon: Star, color: 'from-purple-500 to-purple-600' },
            ].map((item) => (
              <div key={item.step} className="relative group">
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 group-hover:border-blue-200 group-hover:shadow-xl group-hover:shadow-blue-500/10 transition-all duration-300">
                  <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center shadow-lg mb-5`}>
                    <item.icon size={24} className="text-white" />
                  </div>
                  <div className="text-xs font-black text-blue-200 mb-2">STEP {item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-10 sm:p-16 overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
            </div>
            <div className="relative text-center">
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Ready to Get Started?
              </h2>
              <p className="mt-4 text-lg text-blue-100 max-w-xl mx-auto">
                Join thousands of customers who have found reliable workers through our platform.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/search" className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                  Find Workers
                </Link>
                {!user && (
                  <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-white/20 text-white font-bold rounded-xl border border-white/30 hover:bg-white/30 transition-all">
                    Register Free
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm">WF</span>
                </div>
                <span className="font-bold text-xl text-white">WorkerFinder</span>
              </div>
              <p className="text-sm leading-relaxed">
                Connecting customers with skilled local workers across India. Find the right professional for any job.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/search" className="hover:text-white transition-colors">Find Workers</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Popular Skills</h4>
              <ul className="space-y-2 text-sm">
                {['Electrician', 'Plumber', 'Carpenter', 'Tutor', 'Painter'].map(s => (
                  <li key={s}><Link to={`/search?skill=${s}`} className="hover:text-white transition-colors">{s}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>📧 support@workerfinder.in</li>
                <li>📞 +91 1800-123-4567</li>
                <li>📍 Mumbai, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-8 text-center text-sm">
            <p>© 2025 WorkerFinder. All rights reserved. Built with ❤️ for Advanced Java Programming.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
