import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import ViewToggle from '../components/ViewToggle';
import PortalCard from '../components/PortalCard';
import { portals } from '../data/portals';
import type { ViewMode } from '../types';

const Dashboard: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  const filteredPortals = portals.filter(
    (portal) =>
      portal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.abbreviation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      portal.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950' : 'bg-gray-50'
    }`}>
      {/* Navbar */}
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className={`text-5xl font-bold mb-4 ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Welcome to <span className="text-cyan-400">Nexus</span>
          </h1>
          <p className={`text-lg max-w-3xl ${
            isDarkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            A unified ecosystem of specialized enterprise portals. Monitor real-time
            performance, manage industrial systems, and streamline your workflow from a
            single dashboard.
          </p>
        </div>

        {/* Search and View Toggle */}
        <div className="flex items-center justify-between mb-8">
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            isDarkMode={isDarkMode}
          />
          <ViewToggle
            viewMode={viewMode}
            setViewMode={setViewMode}
            isDarkMode={isDarkMode}
          />
        </div>

        {/* Portal Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid'
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1'
        }`}>
          {filteredPortals.map((portal) => (
            <PortalCard
              key={portal.id}
              portal={portal}
              isDarkMode={isDarkMode}
            />
          ))}
        </div>

        {/* No Results Message */}
        {filteredPortals.length === 0 && (
          <div className="text-center py-20">
            <p className={`text-lg ${
              isDarkMode ? 'text-slate-400' : 'text-gray-500'
            }`}>
              No portals found matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;