import { Link } from 'react-router-dom';
import { Worker } from '../types';
import StarRating from './StarRating';
import { MapPin, Briefcase, IndianRupee, CheckCircle, XCircle } from 'lucide-react';
import { skillIcons, skillColors } from '../data/mockData';

interface WorkerCardProps {
  worker: Worker;
}

export default function WorkerCard({ worker }: WorkerCardProps) {
  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <Link to={`/worker/${worker.id}`} className="group block bg-white rounded-2xl border border-gray-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
      {/* Header gradient */}
      <div className={`h-20 bg-gradient-to-r ${skillColors[worker.skills[0]] || 'from-blue-400 to-indigo-500'} relative`}>
        <div className="absolute -bottom-6 left-4">
          <div className={`w-14 h-14 ${worker.avatar} rounded-xl flex items-center justify-center text-white text-lg font-bold ring-4 ring-white shadow-lg`}>
            {getInitials(worker.name)}
          </div>
        </div>
        <div className="absolute top-3 right-3">
          {worker.available ? (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-green-700">
              <CheckCircle size={12} /> Available
            </span>
          ) : (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-500">
              <XCircle size={12} /> Busy
            </span>
          )}
        </div>
      </div>

      <div className="pt-9 px-4 pb-4">
        <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{worker.name}</h3>

        <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
          <MapPin size={14} />
          <span>{worker.location}</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {worker.skills.map(skill => (
            <span key={skill} className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-700">
              <span>{skillIcons[skill] || '🔨'}</span>
              {skill}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <StarRating rating={worker.rating} size={14} />
            <span className="text-sm font-semibold text-gray-900">{worker.rating}</span>
            <span className="text-xs text-gray-400">({worker.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Briefcase size={14} />
            <span>{worker.experience}yr exp</span>
            <span className="mx-1">•</span>
            <span>{worker.completedJobs} jobs</span>
          </div>
          <div className="flex items-center gap-0.5 text-sm font-bold text-gray-900">
            <IndianRupee size={14} />
            {worker.hourlyRate}/hr
          </div>
        </div>
      </div>
    </Link>
  );
}
