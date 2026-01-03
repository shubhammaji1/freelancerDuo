import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Code, 
  Palette, 
  Terminal, 
  Cpu, 
  Globe, 
  Zap,
  Shield,
  Users,
  Rocket
} from 'lucide-react';

// --- NEW COMPONENT: The Scroll Thread ---
const ScrollThread = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress relative to this specific container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] // Starts drawing when container hits center of screen
  });

  // Map scroll progress (0 to 1) to path length (0 to 1)
  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div 
      ref={containerRef} 
      className="absolute left-0 w-full h-[400px] -bottom-[350px] z-0 pointer-events-none hidden lg:block"
      aria-hidden="true"
    >
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 1000 400" 
        fill="none" 
        preserveAspectRatio="none"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="threadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0" />
            <stop offset="20%" stopColor="#4F46E5" />
            <stop offset="80%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Path logic:
          M 250 0   -> Start at X=25% (roughly center of left image), Y=0 (top of SVG/bottom of Card 1)
          C 250 200 -> Control point 1 (Vertical drop)
            750 200 -> Control point 2 (Move across)
            750 400 -> End at X=75% (roughly center of right image), Y=400 (bottom of SVG/top of Card 2)
        */}
        <motion.path
          d="M 250 0 C 250 200, 750 200, 750 400"
          stroke="url(#threadGradient)"
          strokeWidth="4"
          fill="none"
          strokeDasharray="10 5"
          style={{ pathLength, opacity }}
        />
        
        {/* Optional: Add a glowing dot at the head of the line */}
        <motion.circle 
          r="6" 
          fill="#9333EA"
          style={{ 
            offsetPath: "path('M 250 0 C 250 200, 750 200, 750 400')",
            offsetDistance: useTransform(pathLength, (v) => `${v * 100}%`),
            opacity
          }} 
        />
      </svg>
    </div>
  );
};

const About: React.FC = () => {
  const teamMembers = [
    {
      name: 'Shubham Maji',
      role: 'Full-Stack Developer',
      bio: 'Passionate about creating scalable web applications with 5+ years of experience in React, Node.js, and cloud technologies.',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Canva', 'Vercel'],
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      experience: '1+ Years',
      projects: '28+ Projects',
      socials: { github: '#', linkedin: '#', twitter: '#' },
      icon: <Terminal className="w-6 h-6" />
    },
    {
      name: 'Pritam Roy Choudhury',
      role: 'Full-Stack Developer',
      bio: 'Creative designer and frontend expert focused on crafting beautiful, user-centered digital experiences that convert.',
      skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Figma', 'Adobe PS'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      experience: '1+ Years',
      projects: '30+ Projects',
      socials: { github: '#', linkedin: '#', twitter: '#' },
      icon: <Palette className="w-6 h-6" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };


  

  return (

      
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      
      {/* Background Decor elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-sm font-semibold tracking-wide mb-4 border border-indigo-200 dark:border-indigo-800">
              Who We Are
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight text-gray-900 dark:text-white">
              Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">Architects</span> <br />
              of the Future
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Two passionate professionals united by a shared vision of creating exceptional digital experiences that make a measurable difference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col lg:flex-row items-center gap-16 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* --- ADDED: The Thread Connector logic --- */}
                {/* We render the thread ONLY inside the first card (index 0), pointing to the next one */}
                {index === 0 && <ScrollThread />}
                
                {/* Image Side */}
                <div className="lg:w-1/2 w-full">
                  <div className="relative group perspective-1000">
                    <motion.div
                      whileHover={{ rotateY: index % 2 === 0 ? 5 : -5, scale: 1.02 }}
                      transition={{ duration: 0.5 }}
                      className="relative z-20 rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                      <img
                        src={member.image || "https://via.placeholder.com/400"}
                        alt={member.name}
                        className="w-full h-[500px] object-cover object-top transition-transform duration-700 group-hover:scale-110"
                      />
                      {/* Floating Info on Image */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                         <div className="flex gap-4 justify-center">
                            <a href={member.socials.github} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-black transition-colors"><Github size={20} /></a>
                            <a href={member.socials.linkedin} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
                            <a href={member.socials.twitter} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-white hover:text-sky-500 transition-colors"><Twitter size={20} /></a>
                         </div>
                      </div>
                    </motion.div>
                    {/* Decorative Blob Behind Image */}
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full blur-[60px] -z-10 opacity-60 ${index % 2 === 0 ? 'bg-indigo-500/30' : 'bg-purple-500/30'}`}></div>
                    
                    {/* Floating Tech Badge */}
                    <motion.div 
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-6 -right-6 z-30 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700"
                    >
                      <div className="text-indigo-600 dark:text-indigo-400">
                        {member.icon}
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 w-full">
                  <h2 className="text-4xl lg:text-5xl font-bold mb-2 text-gray-900 dark:text-white">{member.name}</h2>
                  <p className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 text-xl font-bold mb-6 tracking-wide uppercase">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-5 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 transition-colors">
                      <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{member.experience}</div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Years Experience</div>
                    </div>
                    <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-5 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 transition-colors">
                      <div className="text-3xl font-black text-gray-900 dark:text-white mb-1">{member.projects}</div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Projects Shipped</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Technological Arsenal</h3>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-transparent hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-300 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
     <style>{`
        /* Responsive SVG Clip Path */
        .responsive-clip {
             clip-path: url(#customCardShape);
        }
      `}</style>

      {/* SVG Definition for the notched shape */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="customCardShape" clipPathUnits="objectBoundingBox">
 <path d="M 0.04,0.15 L 0.36,0.15 C 0.38,0.15 0.4,0.13 0.4,0.1 L 0.4,0.05 C 0.4,0.02 0.42,0 0.45,0 L 0.96,0 C 0.98,0 1,0.02 1,0.05 L 1,0.95 C 1,0.98 0.98,1 0.56,1 L 0.04,1 C 0.02,1 0,0.98 0,0.55 L 0,0.2 C 0,0.17 0.02,0.55 0.04,0.55 Z" />       
    </clipPath>
        </defs>
      </svg>

      <section className="relative z-10 py-24 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border-y border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Core Values</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide every line of code we write and every pixel we place.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Quality First',
                description: 'We adhere to strict coding standards and testing protocols to ensure robust solutions.',
                icon: <Shield className="w-8 h-8" />,
                color: 'bg-blue-500'
              },
              {
                title: 'Client Partnership',
                description: 'We work as an extension of your team, ensuring transparent communication throughout.',
                icon: <Users className="w-8 h-8" />,
                color: 'bg-purple-500'
              },
              {
                title: 'Continuous Learning',
                description: 'We stay on the bleeding edge of technology to deliver modern, future-proof solutions.',
                icon: <Zap className="w-8 h-8" />,
                color: 'bg-amber-500'
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative h-full"
              >
                {/* The Clipped Background Layer */}
                <div className="absolute inset-0 bg-white dark:bg-gray-800 shadow-lg border border-gray-100 dark:border-gray-700 responsive-clip transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-2"></div>
                
                {/* The Content Layer */}
                <div className="relative p-8 pt-24 md:pt-28">
                    {/* Icon positioned in the 'Gap' */}
                    <div className="absolute top-0 left-0 w-1/2 h-1/4 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-3">
                        <div className={`w-14 h-14 ${value.color} bg-opacity-10 rounded-2xl flex items-center justify-center text-gray-900 dark:text-white`}>
                            <div className={`${value.color.replace('bg-', 'text-')}`}>
                                {value.icon}
                            </div>
                        </div>
                    </div>

                    {/* Decorative Blur */}
                    <div className={`absolute top-0 right-0 w-32 h-32 ${value.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`}></div>
                    
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white group-hover:translate-x-1 transition-transform">
                        {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {value.description}
                    </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Workflow</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From concept to deployment, we follow a proven methodology.
            </p>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-300 dark:via-indigo-700 to-transparent"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Requirements gathering & analysis', icon: <Globe /> },
              { step: '02', title: 'Planning', description: 'Architecture & Roadmap design', icon: <Cpu /> },
              { step: '03', title: 'Development', description: 'Agile coding with regular updates', icon: <Code /> },
              { step: '04', title: 'Launch', description: 'Deployment & Post-launch support', icon: <Rocket /> },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative z-10 group"
              >
                <div className="flex flex-col items-center text-center">
                  <motion.div 
                    className="w-24 h-24 bg-white dark:bg-gray-800 rounded-full border-4 border-indigo-50 dark:border-gray-700 flex items-center justify-center mb-6 shadow-lg group-hover:border-indigo-500 dark:group-hover:border-indigo-400 transition-colors duration-300 relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <div className="absolute inset-0 bg-indigo-500/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-indigo-600 dark:text-indigo-400">
                        {React.cloneElement(process.icon as React.ReactElement, { size: 32 })}
                    </span>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                        {process.step}
                    </div>
                  </motion.div>
                  
                  <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl w-full hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700">
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{process.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{process.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;