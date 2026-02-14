import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '../assets/SvgIcons/SvgIcons';
import { useTheme } from '../context/ThemeContext';

const WebNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(location.pathname);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    setActiveTab(location.pathname);
    // Check authentication status here
    // const token = localStorage.getItem('token');
    // setIsLoggedIn(!!token);
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setActiveTab(item.key);
    
    if (item.href && item.href.includes('#')) {
      // Handle hash navigation (scroll to sections on home page)
      if (location.pathname !== '/') {
        // Navigate to home first
        navigate('/');
        
        // Wait for navigation then scroll to section
        setTimeout(() => {
          const element = document.querySelector(item.href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        // Already on home page, just scroll
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      // Regular page navigation
      navigate(item.path);
    }
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { path: '/', label: 'Home', key: 'home', href: '#home' },
    { path: '/', label: 'How It Works', key: 'how-it-works', href: '#how-it-works' },
    { path: '/', label: 'Features', key: 'features', href: '#problem' },
    { path: '/', label: 'Assisted Ordering', key: 'assisted-ordering', href: '#assisted-ordering' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleGetStarted = () => {
    if (location.pathname === '/') {
      // Already on home page, scroll to contact section
      const contactElement = document.querySelector('#contact');
      if (contactElement) {
        contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      // Navigate to home page first, then scroll to contact
      navigate('/');
      
      setTimeout(() => {
        const contactElement = document.querySelector('#contact');
        if (contactElement) {
          contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    // Add your logout logic here
    // localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className={`${
      isDark
        ? 'bg-gray-800 text-white'
        : 'bg-white text-gray-800'
    } shadow-lg sticky top-0 z-50`}>
      <div className="container w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/" className="shrink-0 flex items-center">
              <span className="text-2xl font-bold text-blue-600">
                <Logo />
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links - Centered */}
          <div className="hidden sm:flex sm:items-center sm:justify-center sm:flex-1 sm:space-x-8">
            {navItems.map((item) => (
              <div
                key={item.key}
                className="relative inline-flex items-center px-1 pt-1 text-sm font-medium group cursor-pointer"
                onMouseEnter={() => setHoveredTab(item.key)}
                onMouseLeave={() => setHoveredTab(null)}
                onClick={() => handleNavClick(item)}
              >
                {/* Progress Bar Container */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white overflow-hidden">
                  {/* Animated Progress Bar */}
                  <div
                    className={`absolute bottom-0 left-0 h-full bg-secondary transition-all duration-300 ease-out ${
                      activeTab === item.key || location.hash === item.href
                        ? 'w-full'
                        : hoveredTab === item.key
                        ? 'w-full'
                        : 'w-0'
                    }`}
                  />
                </div>

                {/* Text with conditional colors */}
                <span className={`
                  relative z-10 transition-colors duration-200 font-inter font-400 text-sm
                  ${
                    activeTab === item.key || location.hash === item.href
                      ? 'text-secondary'
                      : 'text-gray hover:text-secondary'
                  }
                `}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right Side - Auth Buttons */}
          <div className="hidden sm:flex sm:items-center sm:space-x-4">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={handleLogin}
                  className="px-4 py-1.5 text-sm font-500 font-inter text-secondary hover:text-light hover:bg-primary rounded-md transition-colors border border-secondary hover:border-primary"
                >
                  Login
                </button>
                <button
                  onClick={handleGetStarted}
                  className="px-4 py-2.5 text-sm font-medium font-inter text-light bg-primary hover:bg-secondary rounded-xl transition-colors shadow-sm hover:shadow"
                >
                  Contact Us
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center sm:hidden">
            <button
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              onClick={toggleMobileMenu}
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
            <div
              key={item.key}
              className={`
                block pl-3 pr-4 py-2 text-base font-medium border-l-4 transition-colors cursor-pointer
                ${
                  activeTab === item.key || location.hash === item.href
                    ? 'border-blue-500 text-blue-700 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300'
                }
              `}
              onClick={() => handleNavClick(item)}
            >
              {item.label}
            </div>
          ))}

          {/* Mobile Auth Buttons */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-50"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={handleLogin}
                  className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                >
                  Login
                </button>
                <button
                  onClick={handleGetStarted}
                  className="block w-full text-left pl-3 pr-4 py-2 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 mx-3 rounded-md"
                >
                  Contact Us
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default WebNav;