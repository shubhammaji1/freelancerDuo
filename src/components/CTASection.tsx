import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// --- Custom Glitch Button Component ---
const GlitchButton: React.FC<{ text: string; to: string }> = ({ text, to }) => {
  return (
    <Link  target="_blank" to={to} className="group relative inline-block">
      {/* 1. The Main Container */}
      <div className="relative overflow-hidden rounded-full bg-white px-10 py-5 font-bold text-black hover:bg-black hover:text-white transition-transform duration-300 hover:scale-105 active:scale-95">
        
        {/* 2. The Static/Noise Background Animation */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 animate-[noise_0.2s_infinite] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]" />
        </div>

        {/* 3. The Glitch Lines (Horizontal Cyan/Magenta flashes) */}
        {/* Line 1 */}
        <div className="absolute left-0 top-1/4 h-[2px] w-full -translate-x-full animate-[glitch-line_3s_infinite_linear] bg-cyan-400 opacity-50 blur-[1px]" />
        {/* Line 2 */}
        <div className="absolute left-0 top-3/4 h-[2px] w-full -translate-x-full animate-[glitch-line_2s_infinite_linear_reverse] bg-magenta-400 opacity-50 blur-[1px] delay-700" />

        {/* 4. Text Content */}
        <div className="relative z-10 flex items-center gap-2">
          <span className="text-lg tracking-widest uppercase">{text}</span>
          <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </div>

        {/* 5. Hover Overlay (Scanline effect) */}
        <div className="absolute inset-0 z-20 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-0 transition-opacity duration-300 group-hover:opacity-20 pointer-events-none" />
      </div>

      {/* 6. Background Glow/Shadow */}
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 blur transition-opacity duration-300 group-hover:opacity-50 z-[-1]" />
    </Link>
  );
};

// --- Main CTA Section ---
const CTASection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-yellow-400 to-yellow-600 relative overflow-hidden">
      
      {/* Optional: Add custom keyframes for the glitch effect in a style tag */}
      <style>{`
        @keyframes noise {
          0% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -5%); }
          20% { transform: translate(-10%, 5%); }
          30% { transform: translate(5%, -10%); }
          40% { transform: translate(-5%, 15%); }
          50% { transform: translate(-10%, 5%); }
          60% { transform: translate(15%, 0); }
          70% { transform: translate(0, 10%); }
          80% { transform: translate(-15%, 0); }
          90% { transform: translate(10%, 5%); }
          100% { transform: translate(5%, 0); }
        }
        @keyframes glitch-line {
          0% { transform: translateX(-100%); }
          10%, 100% { transform: translateX(100%); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-tight">
           Stop scrolling. Start scaling.
          </h2>
          <p className="text-xl text-black/80 mb-12 max-w-2xl mx-auto font-medium">
            Your thumb has done enough work. Let our premium features take over.
          </p>
          
          {/* Replaced old button with new GlitchButton */}
          <GlitchButton text="Get Started Today" to="https://calendly.com/freelaceduo/30min" />
          
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;