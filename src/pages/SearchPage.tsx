import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin, X, Star, Briefcase, Grid3X3, List } from 'lucide-react';
import { workers as allWorkers, SKILLS, LOCATIONS, skillIcons } from '../data/mockData';
import WorkerCard from '../components/WorkerCard';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchSkill, setSearchSkill] = useState(searchParams.get('skill') || '');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchName, setSearchName] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'price-low' | 'price-high' | 'experience'>('rating');
  const [availability, setAvailability] = useState<'all' | 'available' | 'busy'>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const skill = searchParams.get('skill');
    if (skill) setSearchSkill(skill);
  }, [searchParams]);

  const filteredWorkers = useMemo(() => {
    let result = [...allWorkers];

    if (searchSkill) {
      result = result.filter(w =>
        w.skills.some(s => s.toLowerCase().includes(searchSkill.toLowerCase()))
      );
    }
    if (searchLocation) {
      result = result.filter(w =>
        w.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }
    if (searchName) {
      result = result.filter(w =>
        w.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }
    if (availability === 'available') {
      result = result.filter(w => w.available);
    } else if (availability === 'busy') {
      result = result.filter(w => !w.available);
    }

    switch (sortBy) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'price-low': result.sort((a, b) => a.hourlyRate - b.hourlyRate); break;
      case 'price-high': result.sort((a, b) => b.hourlyRate - a.hourlyRate); break;
      case 'experience': result.sort((a, b) => b.experience - a.experience); break;
    }

    return result;
  }, [searchSkill, searchLocation, searchName, sortBy, availability]);

  const clearFilters = () => {
    setSearchSkill('');
    setSearchLocation('');
    setSearchName('');
    setAvailability('all');
    setSearchParams({});
  };

  const activeFilterCount = [searchSkill, searchLocation, availability !== 'all'].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-3">
            {/* Main Search */}
            <div className="flex-1 flex gap-2">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  placeholder="Search by worker name..."
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <div className="hidden sm:block w-48 relative">
                <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <select
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition-all"
                >
                  <option value="">All Locations</option>
                  {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                </select>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  showFilters || activeFilterCount > 0
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <SlidersHorizontal size={16} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">{activeFilterCount}</span>
                )}
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Skill</label>
                  <select
                    value={searchSkill}
                    onChange={(e) => { setSearchSkill(e.target.value); setSearchParams(e.target.value ? { skill: e.target.value } : {}); }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Skills</option>
                    {SKILLS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Availability</label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value as typeof availability)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Workers</option>
                    <option value="available">Available Now</option>
                    <option value="busy">Currently Busy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="experience">Most Experienced</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button onClick={clearFilters} className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors w-full justify-center">
                    <X size={14} /> Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {filteredWorkers.length} Worker{filteredWorkers.length !== 1 ? 's' : ''} Found
            </h2>
            {searchSkill && (
              <p className="text-sm text-gray-500 mt-0.5">
                Showing {skillIcons[searchSkill] || '🔨'} {searchSkill} workers
              </p>
            )}
          </div>
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-400'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Active Filters Tags */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {searchSkill && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                {skillIcons[searchSkill]} {searchSkill}
                <button onClick={() => { setSearchSkill(''); setSearchParams({}); }} className="ml-1 hover:text-blue-900"><X size={12} /></button>
              </span>
            )}
            {searchLocation && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                <MapPin size={12} /> {searchLocation}
                <button onClick={() => setSearchLocation('')} className="ml-1 hover:text-green-900"><X size={12} /></button>
              </span>
            )}
            {availability !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                {availability === 'available' ? 'Available' : 'Busy'}
                <button onClick={() => setAvailability('all')} className="ml-1 hover:text-purple-900"><X size={12} /></button>
              </span>
            )}
          </div>
        )}

        {/* Worker Grid */}
        {filteredWorkers.length > 0 ? (
          <div className={viewMode === 'grid'
            ? 'grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'
            : 'space-y-3 max-w-3xl'
          }>
            {filteredWorkers.map(worker => (
              viewMode === 'grid'
                ? <WorkerCard key={worker.id} worker={worker} />
                : <WorkerListItem key={worker.id} worker={worker} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Workers Found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or search criteria</p>
            <button onClick={clearFilters} className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors">
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function WorkerListItem({ worker }: { worker: typeof allWorkers[0] }) {
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <a href={`/worker/${worker.id}`} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all group">
      <div className={`w-12 h-12 ${worker.avatar} rounded-xl flex items-center justify-center text-white font-bold shrink-0`}>
        {getInitials(worker.name)}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">{worker.name}</h3>
        <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
          <span className="flex items-center gap-1"><MapPin size={12} />{worker.location}</span>
          <span className="flex items-center gap-1"><Briefcase size={12} />{worker.experience}yr</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-1.5">
          {worker.skills.map(s => (
            <span key={s} className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">{skillIcons[s]} {s}</span>
          ))}
        </div>
      </div>
      <div className="text-right shrink-0">
        <div className="flex items-center gap-1">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-bold text-gray-900">{worker.rating}</span>
        </div>
        <div className="text-sm font-bold text-gray-900 mt-1">₹{worker.hourlyRate}/hr</div>
      </div>
    </a>
  );
}
