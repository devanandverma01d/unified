import React from 'react';
import { Grid3x3, List } from 'lucide-react';
import type { ViewMode } from '../types';

interface ViewToggleProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isDarkMode: boolean;
}

const ViewToggle: React.FC<ViewToggleProps> = ({
  viewMode,
  setViewMode,
  isDarkMode
}) => {
  return (
    <div className={`flex items-center gap-2 p-1 rounded-lg ${
      isDarkMode ? 'bg-slate-800' : 'bg-gray-100'
    }`}>
      <button
        onClick={() => setViewMode('grid')}
        className={`p-2 rounded-md transition-all ${
          viewMode === 'grid'
            ? isDarkMode
              ? 'bg-slate-700 text-cyan-400'
              : 'bg-white text-cyan-600 shadow-sm'
            : isDarkMode
            ? 'text-slate-400 hover:text-slate-300'
            : 'text-gray-400 hover:text-gray-600'
        }`}
        title="Grid View"
      >
        <Grid3x3 className="w-5 h-5" />
      </button>
      <button
        onClick={() => setViewMode('list')}
        className={`p-2 rounded-md transition-all ${
          viewMode === 'list'
            ? isDarkMode
              ? 'bg-slate-700 text-cyan-400'
              : 'bg-white text-cyan-600 shadow-sm'
            : isDarkMode
            ? 'text-slate-400 hover:text-slate-300'
            : 'text-gray-400 hover:text-gray-600'
        }`}
        title="List View"
      >
        <List className="w-5 h-5" />
      </button>
    </div>
  );
};

export default ViewToggle;