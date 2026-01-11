import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  isDarkMode: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  isDarkMode
}) => {
  return (
    <div className="relative max-w-2xl">
      <Search className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
        isDarkMode ? 'text-slate-400' : 'text-gray-400'
      }`} />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="SEARCH ALL PORTALS & SYSTEMS..."
        className={`w-full pl-12 pr-20 py-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-colors ${
          isDarkMode
            ? 'bg-slate-800 text-white placeholder-slate-500 border border-slate-700 focus:border-slate-600 focus:outline-none'
            : 'bg-white text-gray-900 placeholder-gray-400 border border-gray-300 focus:border-gray-400 focus:outline-none'
        }`}
      />
      <div className={`absolute right-4 top-1/2 transform -translate-y-1/2 px-2 py-1 rounded text-xs font-mono ${
        isDarkMode
          ? 'bg-slate-700 text-slate-400'
          : 'bg-gray-200 text-gray-500'
      }`}>
        ⌘F
      </div>
    </div>
  );
};

export default SearchBar;