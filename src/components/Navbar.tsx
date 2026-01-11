import React from 'react';
import { Sun, Moon, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
  portalName?: string;
  portalAbbreviation?: string;
  portalIcon?: string;
  showBackButton?: boolean;
  customMenus?: string[];
}

const Navbar: React.FC<NavbarProps> = ({
  isDarkMode,
  setIsDarkMode,
  portalName,
  portalAbbreviation,
  portalIcon,
  showBackButton = false,
  customMenus = []
}) => {
  const navigate = useNavigate();

  return (
    <nav className={`${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'} border-b`}>
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section - Logo/Portal Info */}
          <div className="flex items-center gap-4">
            {showBackButton ? (
              <div className="flex items-center gap-3">
                <div className={`text-2xl ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                  {portalIcon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className={`text-lg font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {portalAbbreviation}
                    </h2>
                    <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`} />
                  </div>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-gray-500'} uppercase tracking-wide`}>
                    {portalName}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className={`text-2xl ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                  ⚓
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className={`text-lg font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      SMGD
                    </h2>
                    <ChevronDown className={`w-4 h-4 ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`} />
                  </div>
                  <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-gray-500'} uppercase tracking-wide`}>
                    Strategic Maritime Grid Deployment
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Section - Navigation & Actions */}
          <div className="flex items-center gap-3">
            {showBackButton && (
              <>
                <button
                  onClick={() => navigate('/')}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isDarkMode
                      ? 'text-slate-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🏠 HOME
                </button>
                <button
                  onClick={() => navigate('/organizational-structure')}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isDarkMode
                      ? 'text-slate-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  ORGANISATIONAL STRUCTURE
                </button>
                <button
                  onClick={() => alert('Contact Us page - Coming Soon!')}
                  className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isDarkMode
                      ? 'text-slate-300 hover:text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  CONTACT US
                </button>
                {/* Dynamic Custom Menus */}
                {customMenus && customMenus.length > 0 && customMenus.map((menu, index) => (
                  <button
                    key={index}
                    onClick={() => alert(`${menu} page - Coming Soon!`)}
                    className={`px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                      isDarkMode
                        ? 'text-slate-300 hover:text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {menu}
                  </button>
                ))}
              </>
            )}

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* Sign In Button */}
            <button className="px-6 py-2 bg-cyan-500 text-white text-sm font-bold uppercase tracking-wide rounded-lg hover:bg-cyan-600 transition-colors">
              SIGN IN
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;