import React, { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  XMarkIcon, 
  ArrowTopRightOnSquareIcon, 
  CodeBracketIcon, 
  SparklesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

// --- DATA ---
interface Project {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  stats: { label: string; value: string }[];
  featured?: boolean; // New property to make a card "Big" in the grid
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Neon Commerce',
    category: 'E-commerce',
    shortDesc: 'Next-gen shopping experience with 3D product previews.',
    fullDesc: 'A boundary-pushing e-commerce platform that integrates Three.js for real-time 3D product customization. The system handles complex inventory logic while maintaining 60fps animations.',
    technologies: ['Next.js 14', 'Three.js', 'Stripe', 'Zustand'],
    image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=2070&auto=format&fit=crop',
    liveUrl: '#',
    stats: [{ label: 'Conversion', value: '+45%' }, { label: 'Load Time', value: '0.8s' }],
    featured: true // Takes up 2 columns
  },
  {
    id: '2',
    title: 'Orbit Dashboard',
    category: 'SaaS',
    shortDesc: 'AI-driven analytics for massive datasets.',
    fullDesc: 'An enterprise analytics suite capable of processing millions of rows of data in the browser using WebWorkers and WASM. Features a customizable widget system.',
    technologies: ['React', 'Rust (WASM)', 'D3.js', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    stats: [{ label: 'Data Points', value: '1M+' }, { label: 'Users', value: '12k' }],
    featured: false
  },
  {
    id: '3',
    title: 'Zenith Health',
    category: 'Mobile App',
    shortDesc: 'Telemedicine app with real-time vitals monitoring.',
    fullDesc: 'A secure, HIPAA-compliant mobile application allowing doctors to monitor patient vitals remotely via wearable integration.',
    technologies: ['React Native', 'Firebase', 'WebRTC'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
    stats: [{ label: 'Downloads', value: '50k+' }, { label: 'Rating', value: '4.9' }],
    featured: false
  },
  {
    id: '4',
    title: 'Aura Finance',
    category: 'Fintech',
    shortDesc: 'DeFi portfolio tracker with predictive AI.',
    fullDesc: 'A decentralized finance dashboard that aggregates assets across 5 different chains and uses LSTM models to predict short-term market movements.',
    technologies: ['Solidity', 'Ethers.js', 'Python', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2089&auto=format&fit=crop',
    liveUrl: '#',
    stats: [{ label: 'Assets', value: '$20M+' }, { label: 'Chains', value: '5' }],
    featured: true
  },
   {
    id: '5',
    title: 'Lumina Arch',
    category: 'Web Design',
    shortDesc: 'Award-winning portfolio for an architecture firm.',
    fullDesc: 'Minimalist, image-heavy portfolio site with custom scroll physics and page transitions.',
    technologies: ['Nuxt', 'GSAP', 'Prismic'],
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop',
    stats: [{ label: 'Awards', value: '3' }, { label: 'Visits', value: '100k' }],
    featured: false
  }
];

// --- COMPONENT: Spotlight Card ---
// This handles the "mouse following light" effect
const SpotlightCard = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative border border-white/10 bg-gray-900/50 overflow-hidden rounded-3xl ${className}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
    >
      {/* Spotlight Gradient Layer */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(99, 102, 241, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      {/* Content */}
      <div className="relative h-full">{children}</div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30 font-sans relative overflow-x-hidden">
      
      {/* Background Noise & Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 pt-24 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 text-indigo-400 font-medium mb-4"
            >
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
            >
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Digital Reality</span>
            </motion.h1>
          </div>
          
          {/* Filter Pill */}
          {/* <motion.div 
             initial={{ opacity: 0, x: 20 }} 
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="flex flex-wrap gap-2 p-1 bg-white/5 border border-white/10 rounded-full backdrop-blur-md"
          >
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div> */}
        </div>

        {/* Bento Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`${project.featured ? 'md:col-span-2' : 'md:col-span-1'} h-full`}
              >
                <SpotlightCard 
                  onClick={() => setSelectedProject(project)}
                  className="h-full cursor-pointer group"
                >
                  <div className="flex flex-col h-full">
                    {/* Image Section */}
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      {/* Floating Category Tag */}
                      <div className="absolute top-4 left-4 z-20">
                         <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/10 rounded-lg">
                           {project.category}
                         </span>
                      </div>
                    </div>

                    {/* Text Section */}
                    <div className="p-6 md:p-8 flex flex-col flex-grow bg-[#0f0f0f]">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h3>
                        <ArrowRightIcon className="w-6 h-6 text-gray-500 -rotate-45 group-hover:rotate-0 group-hover:text-white transition-all duration-300" />
                      </div>
                      <p className="text-gray-400 text-sm md:text-base mb-6 line-clamp-2">
                        {project.shortDesc}
                      </p>
                      
                      <div className="mt-auto flex flex-wrap gap-2">
                         {project.technologies.slice(0, 3).map(t => (
                           <span key={t} className="text-xs text-gray-500 border border-white/5 px-2 py-1 rounded bg-white/5">
                             {t}
                           </span>
                         ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* --- Full Screen Modal --- */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             {/* Backdrop */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedProject(null)}
               className="absolute inset-0 bg-black/90 backdrop-blur-xl"
             />

             {/* Modal Container */}
             <motion.div 
               layoutId={selectedProject.id}
               className="relative w-full max-w-6xl max-h-[90vh] bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10"
             >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-white hover:text-black rounded-full text-white transition-colors border border-white/10"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>

                {/* Left: Image (Hero) */}
                <div className="w-full md:w-3/5 relative h-64 md:h-auto">
                   <img 
                     src={selectedProject.image} 
                     alt={selectedProject.title}
                     className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80 md:hidden" />
                </div>

                {/* Right: Content */}
                <div className="w-full md:w-2/5 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-[#0a0a0a]">
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.2 }}
                   >
                     <div className="flex items-center gap-3 mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-indigo-400 font-bold uppercase tracking-widest text-xs">
                          {selectedProject.category}
                        </span>
                     </div>

                     <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                       {selectedProject.title}
                     </h2>

                     <p className="text-gray-400 text-lg leading-relaxed mb-8">
                       {selectedProject.fullDesc}
                     </p>

                     {/* Stats Grid */}
                     <div className="grid grid-cols-2 gap-4 mb-8">
                        {selectedProject.stats.map((stat, i) => (
                          <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                             <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                             <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                          </div>
                        ))}
                     </div>

                     <div className="space-y-6">
                        <div>
                          <h4 className="text-white font-bold mb-3">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                             {selectedProject.technologies.map(t => (
                               <span key={t} className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-300 text-sm border border-indigo-500/20">
                                 {t}
                               </span>
                             ))}
                          </div>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex gap-4">
                           {selectedProject.liveUrl && (
                             <a href="#" className="flex-1 bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors">
                               Visit Site <ArrowTopRightOnSquareIcon className="w-5 h-5" />
                             </a>
                           )}
                           {selectedProject.githubUrl && (
                             <a href="#" className="flex-1 bg-white/5 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 border border-white/10 transition-colors">
                               Code <CodeBracketIcon className="w-5 h-5" />
                             </a>
                           )}
                        </div>
                     </div>
                   </motion.div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555; 

        }
      `}</style>
    </div>
  );
};

export default Portfolio;