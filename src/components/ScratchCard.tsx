import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';

// --- Improved Scratch Card Component ---
interface ScratchCardProps {
  children: React.ReactNode;
}

const ScratchCard: React.FC<ScratchCardProps> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  // Function to draw the attractive cover
  const drawCover = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // 1. Create a Brand Gradient (Blue to Teal)
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#3B82F6'); // Blue-500
    gradient.addColorStop(1, '#0D9488'); // Teal-600
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Add a pattern (Subtle Dots)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    for (let i = 0; i < width; i += 20) {
      for (let j = 0; j < height; j += 20) {
        ctx.beginPath();
        ctx.arc(i, j, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Add "Scratch Here" Text
    ctx.font = 'bold 24px sans-serif';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Add a text shadow for better visibility
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 10;
    ctx.fillText("✨ Scratch Me! ✨", width / 2, height / 2);
    ctx.shadowBlur = 0; // Reset shadow for scratching
  }, []);

  // Check how much of the card is revealed
  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Sample pixels to see transparency (This is performance intensive, so we use a small sample)
    // For specific accuracy we'd read the whole buffer, but here we'll rely on user action
    // Simpler Approach for "Perfect" UX: If user scratches for a certain duration/amount, reveal all.
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const initCanvas = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      drawCover(ctx, canvas.width, canvas.height);
    };

    initCanvas();
    window.addEventListener('resize', initCanvas);
    return () => window.removeEventListener('resize', initCanvas);
  }, [drawCover]);

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (isRevealed) return;
    
    setIsScratching(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let x, y;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = (e as React.MouseEvent).clientX - rect.left;
      y = (e as React.MouseEvent).clientY - rect.top;
    }

    // Smooth Eraser
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    // Varies brush size slightly for natural feel
    ctx.arc(x, y, 35, 0, Math.PI * 2);
    ctx.fill();
  };

  const handleScratchEnd = () => {
    setIsScratching(false);
    // Optional: Logic to calculate % scratched could go here to auto-reveal
    // For now, we keep it manual for the fun factor, or user clicks content
  };

  return (
    <div ref={containerRef} className="relative w-full h-full rounded-2xl overflow-hidden group">
      {/* Background decoration that shows while scratching */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-white dark:from-gray-800 dark:to-gray-900 z-0" />

      {/* Actual Content */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>

      {/* Scratch Canvas Overlay */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.canvas
            ref={canvasRef}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseMove={scratch}
            onTouchMove={scratch}
            onMouseUp={handleScratchEnd}
            onTouchEnd={handleScratchEnd}
            className="absolute top-0 left-0 w-full h-full cursor-grab active:cursor-grabbing touch-none z-20 transition-all duration-500"
          />
        )}
      </AnimatePresence>

      {/* Hint to finish revealing (Optional UX improvement) */}
      {isScratching && !isRevealed && (
        <button 
          onClick={() => setIsRevealed(true)}
          className="absolute bottom-4 right-4 z-30 text-xs bg-black/50 text-white px-3 py-1 rounded-full backdrop-blur-sm hover:bg-black/70 transition"
        >
          Reveal All
        </button>
      )}
    </div>
  );
};

// --- Main Services Section ---
const ServicesSection: React.FC = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Full-stack web applications built with React, Node, and modern frameworks.',
      icon: '🚀',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      text: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'UI/UX Design',
      description: 'Creating intuitive, pixel-perfect interfaces that drive user engagement.',
      icon: '🎨',
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      text: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile solutions for iOS and Android ecosystems.',
      icon: '📱',
      bg: 'bg-teal-100 dark:bg-teal-900/30',
      text: 'text-teal-600 dark:text-teal-400'
    },
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 relative overflow-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl dark:bg-primary-900/20" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl dark:bg-accent-900/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary-600 dark:text-primary-400 font-semibold tracking-wider uppercase text-sm">
            What We Do
          </span>
          <h2 className="mt-2 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Our Services
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto mt-4 rounded-full" />
          <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Interactive solutions for your digital needs. <br/>
            <span className="text-sm italic opacity-75">(Try scratching the cards below!)</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-[400px]" // Fixed height for consistent look
            >
              <div className="h-full rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                <ScratchCard>
                  {/* The Revealed Card Content */}
                  <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-gray-800">
                    
                    {/* Animated Icon Container */}
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className={`w-20 h-20 ${service.bg} rounded-2xl flex items-center justify-center mb-6 shadow-inner`}
                    >
                      <span className="text-4xl">{service.icon}</span>
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <Link
                      to="/services"
                      className={`group inline-flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${service.bg} ${service.text} hover:brightness-95`}
                    >
                      <span>Explore</span>
                      <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </ScratchCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;