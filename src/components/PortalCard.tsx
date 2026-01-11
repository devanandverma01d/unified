import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Portal } from '../types';

interface PortalCardProps {
  portal: Portal;
  isDarkMode: boolean;
}

const PortalCard: React.FC<PortalCardProps> = ({ portal, isDarkMode }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/portal/${portal.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
        isDarkMode
          ? 'bg-slate-800 border border-slate-700 hover:border-slate-600 hover:shadow-xl hover:shadow-slate-900/50'
          : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl'
      }`}
    >
      {/* Online Status Indicator */}
      {portal.isOnline && (
        <div className="absolute top-4 right-4">
          <div className="relative">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <div className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full animate-ping opacity-75"></div>
          </div>
        </div>
      )}

      {/* Icon */}
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 bg-gradient-to-br ${portal.gradientColor} shadow-lg`}>
        {portal.icon}
      </div>

      {/* Portal Name */}
      <h3 className={`text-2xl font-bold mb-3 ${
        isDarkMode ? 'text-white' : 'text-gray-900'
      }`}>
        {portal.abbreviation}
      </h3>

      {/* Description */}
      <p className={`text-sm leading-relaxed mb-6 ${
        isDarkMode ? 'text-slate-400' : 'text-gray-600'
      }`}>
        {portal.description}
      </p>

      {/* Status Bar */}
      <div className={`flex items-center justify-between pt-4 border-t ${
        isDarkMode ? 'border-slate-700' : 'border-gray-200'
      }`}>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
            isDarkMode ? 'text-slate-500' : 'text-gray-400'
          }`}>
            {portal.status.label}
          </p>
          <p className={`text-lg font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {portal.status.value}
          </p>
        </div>
        <div className={`p-2 rounded-lg transition-all group-hover:translate-x-1 ${
          isDarkMode
            ? 'bg-slate-700 group-hover:bg-slate-600'
            : 'bg-gray-100 group-hover:bg-gray-200'
        }`}>
          <ArrowRight className={`w-5 h-5 ${
            isDarkMode ? 'text-slate-400' : 'text-gray-500'
          }`} />
        </div>
      </div>
    </div>
  );
};

export default PortalCard;