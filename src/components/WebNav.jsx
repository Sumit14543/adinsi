import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const WebNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(location.pathname);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveTab(location.pathname);
    // Scroll to top when route changes
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleNavClick = (path) => {
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
    
    // If already on the target page, scroll to top
    if (location.pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/contact', label: 'Contact Us' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex-shrink-0 flex items-center"
              onClick={() => handleNavClick('/')}
            >
              <span className="text-2xl font-bold text-blue-600">FreshMart</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className="relative inline-flex items-center px-1 pt-1 text-sm font-medium group"
                onMouseEnter={() => setHoveredTab(item.path)}
                onMouseLeave={() => setHoveredTab(null)}
              >
                {/* Progress Bar Container */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-200 overflow-hidden">
                  <div 
                    className={`absolute bottom-0 left-0 h-full bg-blue-600 transition-all duration-300 ease-out ${
                      activeTab === item.path ? 'w-full' : 
                      hoveredTab === item.path ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>

                <span className={`
                  relative z-10 transition-colors duration-200
                  ${activeTab === item.path 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-blue-600'
                  }
                `}>
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button 
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`sm:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
        <div className="pt-2 pb-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => handleNavClick(item.path)}
              className={`
                block pl-3 pr-4 py-2 text-base font-medium border-l-4 transition-colors
                ${activeTab === item.path 
                  ? 'border-blue-500 text-blue-700 bg-blue-50' 
                  : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300'
                }
              `}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default WebNav;