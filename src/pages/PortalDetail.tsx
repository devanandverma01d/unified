import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronRight, ChevronLeft, FileText, MoreVertical } from 'lucide-react';
import Navbar from '../components/Navbar';
import { portals } from '../data/portals';

const PortalDetail: React.FC = () => {
  const { portalId } = useParams<{ portalId: string }>();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [leftSidebarCollapsed, setLeftSidebarCollapsed] = useState(false);
  const [rightSidebarCollapsed, setRightSidebarCollapsed] = useState(false);

  const portal = portals.find((p) => p.id === portalId);

  if (!portal) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-white text-xl">Portal not found</p>
      </div>
    );
  }

  const slides = [
    {
      quote: portal.detailPage.quote,
      subtitle: portal.detailPage.subtitle,
      image: portal.detailPage.heroImage
    },
    {
      quote: '"The sea is everything. It covers seven-tenths of the terrestrial globe."',
      subtitle: portal.detailPage.subtitle,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80'
    },
    {
      quote: '"He who commands the sea has command of everything."',
      subtitle: portal.detailPage.subtitle,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-950' : 'bg-gray-50'}`}>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          portalName={portal.name}
          portalAbbreviation={portal.abbreviation}
          portalIcon={portal.icon}
          showBackButton={true}
          customMenus={portal.headerMenus}
        />
      </div>

      {/* Main Layout with Sidebars */}
      <div className="flex pt-[73px]">
        {/* Fixed Left Sidebar */}
        <div
          className={`fixed left-0 top-[73px] bottom-0 ${
            leftSidebarCollapsed ? 'w-16' : 'w-64'
          } ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
          } border-r transition-all duration-300 overflow-y-auto z-40`}
        >
          {/* Command Center Header */}
          <div className={`p-4 border-b ${isDarkMode ? 'border-slate-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              {!leftSidebarCollapsed && (
                <h3 className="text-orange-400 text-xs font-bold uppercase tracking-wider">
                  🔶 COMMAND CENTER
                </h3>
              )}
              <button
                onClick={() => setLeftSidebarCollapsed(!leftSidebarCollapsed)}
                className={`p-1 rounded ${
                  isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'
                }`}
              >
                {leftSidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            {portal.detailPage.sidebarMenu.map((item, index) => (
              <button
                key={item.id}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  index === 0
                    ? isDarkMode
                      ? 'bg-slate-800 text-cyan-400 border-l-2 border-cyan-400'
                      : 'bg-gray-100 text-cyan-600 border-l-2 border-cyan-600'
                    : isDarkMode
                    ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {!leftSidebarCollapsed && (
                  <>
                    <span className="flex-1 text-left uppercase tracking-wide font-medium">
                      {item.label}
                    </span>
                    {item.hasSubmenu && <ChevronRight className="w-4 h-4" />}
                  </>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div
          className={`flex-1 ${leftSidebarCollapsed ? 'ml-16' : 'ml-64'} ${
            rightSidebarCollapsed ? 'mr-16' : 'mr-80'
          } transition-all duration-300`}
        >
          {/* Hero Carousel */}
          <div className="relative h-96 overflow-hidden">
            <img
              src={slides[currentSlide].image}
              alt={portal.name}
              className="w-full h-full object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent">
              <div className="max-w-6xl mx-auto px-8 h-full flex flex-col justify-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 italic leading-tight">
                  {slides[currentSlide].quote.split(' - ')[0].replace(/"/g, '')}
                  <span className="text-amber-400 not-italic">
                    {' - '}
                    {slides[currentSlide].quote.split(' - ')[1]?.replace(/"/g, '')}
                  </span>
                </h1>
                <div className="h-1 w-24 bg-amber-400 mb-4"></div>
                <p className="text-xs text-slate-300 uppercase tracking-widest font-semibold">
                  {slides[currentSlide].subtitle}
                </p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all ${
                    index === currentSlide
                      ? 'w-8 h-2 bg-white rounded-full'
                      : 'w-2 h-2 bg-white/50 rounded-full hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-12">
            {/* About and Image Side by Side */}
            <div className="grid grid-cols-2 gap-8">
              {/* About Section */}
              <div
                className={`rounded-lg p-8 ${
                  isDarkMode
                    ? 'bg-slate-900 border border-slate-800'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-1 w-1 bg-amber-400"></div>
                  <h2
                    className={`text-2xl font-bold uppercase tracking-wide ${
                      isDarkMode ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    ABOUT {portal.abbreviation}
                  </h2>
                </div>
                <p
                  className={`leading-relaxed ${
                    isDarkMode ? 'text-slate-400' : 'text-gray-600'
                  }`}
                >
                  {portal.detailPage.about}
                </p>
              </div>

              {/* Image Section with Title */}
              <div
                className={`rounded-lg overflow-hidden ${
                  isDarkMode
                    ? 'bg-slate-900 border border-slate-800'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`p-6 border-b ${isDarkMode ? 'border-slate-800' : 'border-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-1 bg-amber-400"></div>
                    <h2
                      className={`text-2xl font-bold uppercase tracking-wide ${
                        isDarkMode ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      AT THE HELM
                    </h2>
                  </div>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
                  alt="At The Helm"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Right Sidebar */}
        <div
          className={`fixed right-0 top-[73px] bottom-0 ${
            rightSidebarCollapsed ? 'w-16' : 'w-80'
          } ${
            isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'
          } border-l transition-all duration-300 overflow-y-auto z-40`}
        >
          {/* Header with Collapse Button */}
          <div className={`p-4 border-b ${isDarkMode ? 'border-slate-800' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              {!rightSidebarCollapsed && (
                <h3 className="text-cyan-400 text-xs font-bold uppercase tracking-wider">
                  🔷 INTELLIGENCE FEED
                </h3>
              )}
              <button
                onClick={() => setRightSidebarCollapsed(!rightSidebarCollapsed)}
                className={`p-1 rounded ${
                  isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'
                }`}
              >
                {rightSidebarCollapsed ? (
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {!rightSidebarCollapsed && (
            <div className="p-6 space-y-6">
              {/* Total Visitors Card */}
              <div
                className={`rounded-lg p-6 ${
                  isDarkMode
                    ? 'bg-slate-800 border border-slate-700'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <h3
                  className={`text-xs uppercase tracking-wider mb-4 ${
                    isDarkMode ? 'text-slate-400' : 'text-gray-500'
                  }`}
                >
                  📊 TOTAL VISITORS
                </h3>
                {portal.detailPage.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{stat.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span
                            className={`text-3xl font-bold ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {stat.value}
                          </span>
                          <span
                            className={`text-sm font-semibold ${
                              stat.isPositive ? 'text-green-400' : 'text-red-400'
                            }`}
                          >
                            {stat.change}
                          </span>
                        </div>
                        <p
                          className={`text-xs uppercase tracking-wider ${
                            isDarkMode ? 'text-slate-400' : 'text-gray-500'
                          }`}
                        >
                          {stat.label}
                        </p>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div
                      className={`h-2 rounded-full overflow-hidden ${
                        isDarkMode ? 'bg-slate-700' : 'bg-gray-200'
                      }`}
                    >
                      <div className="h-full w-3/4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Latest Updates Card */}
              <div
                className={`rounded-lg p-6 ${
                  isDarkMode
                    ? 'bg-slate-800 border border-slate-700'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <h3 className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  ⚡ LATEST UPDATES
                </h3>
                <div className="space-y-3">
                  {portal.detailPage.updates.map((update) => (
                    <div
                      key={update.id}
                      className={`flex items-start gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
                        isDarkMode
                          ? 'bg-slate-900 hover:bg-slate-850'
                          : 'bg-white hover:bg-gray-50'
                      }`}
                    >
                      <FileText
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          isDarkMode ? 'text-red-400' : 'text-red-500'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-medium truncate ${
                            isDarkMode ? 'text-white' : 'text-gray-900'
                          }`}
                        >
                          {update.title}
                        </p>
                        <p
                          className={`text-xs ${
                            isDarkMode ? 'text-slate-400' : 'text-gray-500'
                          }`}
                        >
                          {update.size}
                        </p>
                      </div>
                      <button
                        className={`p-1 rounded ${
                          isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-gray-100'
                        }`}
                      >
                        <MoreVertical
                          className={`w-4 h-4 ${
                            isDarkMode ? 'text-slate-400' : 'text-gray-400'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortalDetail;