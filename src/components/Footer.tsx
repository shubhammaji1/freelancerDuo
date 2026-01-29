import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/work' },
    { name: 'Contact', path: 'https://calendly.com/freelaceduo/30min' }
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: <Linkedin size={18} /> },
    { name: 'Twitter', href: '#', icon: <Twitter size={18} /> },
    { name: 'GitHub', href: '#', icon: <Github size={18} /> },
  ];

  return (
    <footer className="relative bg-white dark:bg-[#0a0a0c] border-t border-gray-100 dark:border-gray-800/50 pt-12 md:pt-20 pb-10 overflow-hidden">
      {/* Subtle Background Glow - Adjusted for mobile overflow */}
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/5 rounded-full blur-[80px] md:blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 mb-12 lg:mb-20">
          
          {/* Brand Identity - Takes 5/12 columns on desktop */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600 blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
                <svg viewBox="0 0 200 200" className="w-10 h-10 relative z-10 fill-none stroke-blue-600 dark:stroke-blue-500" strokeWidth="18">
                  <path d="M60 60 H120 C145 60 160 75 160 95 C160 115 150 130 130 135" strokeLinecap="round" />
                  <path d="M50 70 V140 H110 C135 140 150 120 150 95" stroke="#0D9488" strokeLinecap="round" />
                  <path d="M50 100 H90" stroke="#0D9488" strokeLinecap="round" />
                </svg>
              </div>
              {/* REMOVED 'hidden sm:block' to make it visible on mobile */}
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent block">
                FreelancerDuo
              </span>
            </Link>
            
            <p className="text-lg md:text-xl font-medium text-gray-600 dark:text-gray-400 max-w-sm leading-relaxed">
              We build digital interfaces that <span className="text-gray-900 dark:text-white underline decoration-blue-500 underline-offset-4">matter</span>.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ y: -4 }}
                  className="w-11 h-11 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 hover:border-blue-500 transition-all shadow-sm"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections - Takes 7/12 columns on desktop */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
            
            {/* Navigation */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Company</h3>
              <ul className="space-y-3 md:space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 font-medium transition-all flex items-center group">
                      <span className="h-[2px] w-0 bg-blue-600 mr-0 group-hover:w-3 group-hover:mr-2 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600">Reach Out</h3>
              <div className="space-y-3 md:space-y-4 text-gray-500 dark:text-gray-400 font-medium">
                <a href="mailto:hello@freelanceduo.com" className="hover:text-gray-900 dark:hover:text-white block transition-colors break-words">freelaceduo@gmail.com</a>
                <p>+1 (555) 123-4567</p>
                <div className="flex items-center text-green-500 text-sm font-bold">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  Ready for work
                </div>
              </div>
            </div>

            {/* CTA/Status */}
            <div className="flex flex-col justify-start">
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600 mb-4 md:mb-6">Collab</h3>
              <a 
                href="https://calendly.com/freelaceduo/30min" 
                target="_blank" 
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center px-6 py-3 font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-blue-700 w-full sm:w-auto"
              >
                Book a Call
              </a>
            </div>

          </div>
        </div>

        {/* Bottom Footer Section */}
        <div className="pt-8 md:pt-10 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-medium text-gray-400 text-center md:text-left">
            © {currentYear} FreelancerDuo. <span className="inline">— Made for the web.</span>
          </p>
          
          <div className="flex gap-6 md:gap-8 text-[11px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;