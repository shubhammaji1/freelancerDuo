import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    // { name: 'Services', path: '/services' },
    { name: 'Work', path: '/work' },
    // { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        // CHANGED: Fixed positioning with 'top-4' or 'top-6' creates the floating effect
        // 'max-w-5xl' and 'mx-auto' centers the pill
        className="fixed top-6 left-0 right-0 z-50 mx-auto w-[95%] max-w-5xl"
      >
        <div 
            // CHANGED: Added rounded-full for pill shape, border, and shadow
            className={`
            relative px-2 py-2 md:px-6 md:py-3 transition-all duration-300 rounded-full border
            ${scrolled || isOpen
                ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-gray-200 dark:border-gray-700 shadow-xl' 
                : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 shadow-lg'
            }
            `}
        >
          <div className="flex justify-between items-center">
            
            {/* 1. Logo Section */}
            <Link to="/" className="flex items-center space-x-2 pl-2">
                <svg 
                  viewBox="0 0 200 200" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8" 
                >
                  <path 
                    d="M60 60 H120 C145 60 160 75 160 95 C160 115 150 130 130 135" 
                    stroke="#2563EB" 
                    strokeWidth="16" 
                    strokeLinecap="round"
                  />
                  <path 
                    d="M50 70 V140 H110 C135 140 150 120 150 95" 
                    stroke="#0D9488" 
                    strokeWidth="16" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M50 100 H90" 
                    stroke="#0D9488" 
                    strokeWidth="16" 
                    strokeLinecap="round"
                  />
                </svg>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent hidden sm:block">
                FreelancerDuo
              </span>
            </Link>

            {/* 2. Desktop Navigation (Centered) */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    location.pathname === link.path
                      ? 'text-primary-600 dark:text-primary-400 bg-gray-50 dark:bg-gray-800/50'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* 3. Right Side: Theme Toggle + CTA Button */}
            <div className="hidden lg:flex items-center space-x-3 pr-1">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                {isDark ? (
                  <SunIcon className="w-5 h-5 text-yellow-500" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-gray-600" />
                )}
              </motion.button>

              {/* Added "Start Project" Button to match image */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link target="_blank"
                  to="https://calendly.com/freelaceduo/30min"
                  className="bg-gray-800 hover:bg-gray-900 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-gray-900 px-6 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-md"
                >
                  Start Project
                </Link>
              </motion.div>
            </div>

            {/* Mobile Actions (Toggle + Menu) */}
            <div className="lg:hidden flex items-center space-x-2 pr-2">
               <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800"
              >
                {isDark ? (
                  <SunIcon className="w-5 h-5 text-yellow-500" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-gray-600" />
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 transition-colors"
              >
                {isOpen ? (
                  <XMarkIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Bars3Icon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu - detached from the pill for cleaner look */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-2 p-2"
            >
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden p-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-center text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-3 rounded-xl text-sm font-bold"
                  >
                    Start Project
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;