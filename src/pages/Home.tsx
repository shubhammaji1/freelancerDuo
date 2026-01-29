import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRightIcon, 
  CheckIcon, 
  XMarkIcon, 
  PlusIcon, 
  MinusIcon, 
  CalendarDaysIcon 
} from '@heroicons/react/24/outline';
import { InteractiveGridPattern } from '@/components/ui/shadcn-io/interactive-grid-pattern';
import { cn } from '@/lib/utils';
// import ServicesSection from '@/components/ScratchCard';
import CTASection from '@/components/CTASection';
import ServicesAnimation from '@/components/OurServices';
import ScrollAnimation from '@/components/ScrollAnimation';

// --- DATA & CONFIG ---
const CALENDLY_LINK = "https://calendly.com/freelaceduo/30min"; 

const comparisonData = [
  { feature: 'Response Time', us: '< 24 Hours', others: '2-5 Business Days' },
  { feature: 'Design Quality', us: 'Custom Premium UI/UX', others: 'Generic Templates' },
  { feature: 'Code Standards', us: 'Clean, Scalable, Modern', others: 'Spaghetti Code' },
  { feature: 'Post-Launch Support', us: '30 Days Free Priority', others: 'Paid Add-on' },
  { feature: 'Revision Rounds', us: 'Unlimited during Design', others: 'Strictly Limited (2)' },
];

const investmentPlans = [
  {
    name: 'Starter',
    price: 'From $999',
    description: 'Perfect for MVPs and personal portfolios.',
    features: ['Custom Landing Page', 'Mobile Responsive', 'Contact Form', 'Fast Loading Speed', '1 Week Delivery'],
    popular: false,
  },
  {
    name: 'Growth',
    price: 'From $2,499',
    description: 'For businesses ready to scale up.',
    features: ['Multi-page Website', 'CMS Integration', 'Advanced SEO Setup', 'Animations & Interactivity', 'Analytics Integration', '2 Weeks Delivery'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Complex solutions for large organizations.',
    features: ['Full Stack Web App', 'Database Integration', 'User Authentication', 'Payment Gateway', 'API Development', 'Priority Support'],
    popular: false,
  },
];

const faqs = [
  { question: "How long does a typical project take?", answer: "Timeline depends on complexity. A landing page usually takes 3-5 days, while a full website takes 2-3 weeks. We provide a detailed timeline before starting." },
  { question: "Do you offer maintenance after launch?", answer: "Absolutely. We offer a 30-day free support period for any bugs. After that, we have flexible maintenance packages to keep your site secure and updated." },
  { question: "What do I need to provide to get started?", answer: "We just need your vision! Any branding assets (logo, colors) and content (text, images) help, but we can also help create these if you don't have them." },
  { question: "Is the payment refundable?", answer: "We work in milestones. If you aren't happy with the initial design phase, we can discuss refunds. However, once development begins, deposits secure our time and resources." },
];

// --- SUB-COMPONENTS ---

// Reusable Project Card for Hero
const HeroProjectCard: React.FC<{
  title: string;
  category: string;
  image: string;
  className?: string;
  delay?: number;
}> = ({ title, category, image, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ 
      opacity: 1, 
      y: [0, -20, 0], 
    }}
    transition={{
      y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay },
      opacity: { duration: 0.8, delay: 0.5 }
    }}
    className={cn(
      "w-72 md:w-80 bg-white/10 dark:bg-gray-900/40 backdrop-blur-md border border-white/20 dark:border-gray-700 rounded-xl overflow-hidden shadow-2xl z-0",
      className
    )}
  >
    <div className="h-8 bg-white/20 dark:bg-gray-800/50 border-b border-white/10 flex items-center px-4 space-x-2">
      <div className="w-3 h-3 rounded-full bg-red-400/80" />
      <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
      <div className="w-3 h-3 rounded-full bg-green-400/80" />
    </div>
    <div className="relative h-48 overflow-hidden group">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-4 left-4 text-left">
        <p className="text-xs font-semibold text-primary-300 uppercase tracking-wider">{category}</p>
        <h3 className="text-white font-bold text-lg">{title}</h3>
      </div>
    </div>
  </motion.div>
);

const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const features = ['Full-stack Development', 'UI/UX Design', '24/7 Support', 'Fast Delivery'];

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[110vh] lg:min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <InteractiveGridPattern
            className={cn("[mask-image:radial-gradient(800px_circle_at_center,white,transparent)]", "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 opacity-50")}
            width={40} height={40}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="relative flex flex-col items-center justify-center">
            {/* Central Content */}
            <div className="text-center max-w-4xl mx-auto z-20">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-primary-600 to-accent-600 dark:from-white dark:via-primary-400 dark:to-accent-400 bg-clip-text text-transparent leading-tight"
              >
                We Build Digital
                <motion.span 
                  className="block bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent pb-2"
                  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  Experiences
                </motion.span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto"
              >
                A dynamic freelancer duo specializing in modern web development, stunning design, and innovative solutions that drive results.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  {/* UPDATE 4: Redirect to Calendly */}
                  <Link
                    href={CALENDLY_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-primary-600 to-accent-600 text-white px-8 py-4 mb-3 rounded-full font-bold text-lg shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Hire Us Now</span>
                    <CalendarDaysIcon className="w-5 h-5" />
                  </Link>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/work"
                    className="border-2 border-gray-200 dark:border-gray-700 px-8 py-4 rounded-full font-bold text-lg text-gray-700 dark:text-gray-200 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-400 dark:hover:text-primary-400 transition-all duration-300 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                  >
                    View Our Work
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
              >
                {features.map((feature) => (
                  <motion.div 
                    key={feature} 
                    className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-300 bg-white/50 dark:bg-gray-800/50 py-2 px-4 rounded-lg backdrop-blur-sm"
                    whileHover={{ scale: 1.05 }}
                  >
                    <CheckIcon className="w-5 h-5 text-primary-500" />
                    <span className="text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section className="py-24 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-32 bg-primary-500/20 dark:bg-primary-400/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="rounded-[2.5rem] bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 relative">
              {[
                { number: '3+', label: 'Projects Completed' },
                { number: '2+', label: 'Happy Clients' },
                { number: '1+', label: 'Years Experience' },
                { number: '24/7', label: 'Support Available' },
              ].map((stat, index) => (
                <div key={index} className="relative group">
                  <div className="py-12 px-6 flex flex-col items-center justify-center text-center transition-colors duration-300 hover:bg-white/30 dark:hover:bg-gray-800/50">
                    <motion.div 
                      className="text-5xl md:text-6xl font-black bg-gradient-to-b from-gray-900 to-gray-500 dark:from-white dark:to-gray-500 bg-clip-text text-transparent mb-3 filter drop-shadow-sm"
                      whileHover={{ scale: 1.1, translateY: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-sm font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {stat.label}
                    </div>
                  </div>
                  {index !== 3 && <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent" />}
                  {index < 2 && <div className="block md:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />}
                  {(index === 0 || index === 2) && <div className="block md:hidden absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent" />}
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 dark:via-gray-600 to-transparent opacity-50" />
          </motion.div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      {/* <ServicesSection/> */}
         <ServicesAnimation/>
      {/* ================= UPDATE 1: WHY WE ARE BEST (Comparison) ================= */}
     {/* ================= OPTION 1: BENTO GRID STYLE ================= */}
   {/* <section className="py-24 bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
        Why We Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">Different</span>
      </h2>
      <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        We don't just deliver code; we deliver a competitive advantage.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="md:col-span-2 bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -mr-32 -mt-32 transition-all duration-500 group-hover:bg-primary-500/20"></div>
        
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
          <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-2 rounded-lg"><CheckIcon className="w-6 h-6" /></span>
          The Quality Gap
        </h3>

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-400 uppercase text-sm tracking-wider">Traditional Agencies</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-500 line-through decoration-red-400/50"><XMarkIcon className="w-4 h-4 text-red-400" /> Generic Templates</li>
              <li className="flex items-center gap-2 text-gray-500 line-through decoration-red-400/50"><XMarkIcon className="w-4 h-4 text-red-400" /> Slow Communication</li>
              <li className="flex items-center gap-2 text-gray-500 line-through decoration-red-400/50"><XMarkIcon className="w-4 h-4 text-red-400" /> Hidden Fees</li>
            </ul>
          </div>
          <div className="space-y-4 relative">
    
            <div className="absolute -left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>
            
            <h4 className="font-semibold text-primary-500 uppercase text-sm tracking-wider">Our Standard</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><CheckIcon className="w-4 h-4 text-green-500" /> Custom Hand-Coded UI</li>
              <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><CheckIcon className="w-4 h-4 text-green-500" /> Direct Dev Access</li>
              <li className="flex items-center gap-2 text-gray-900 dark:text-white font-medium"><CheckIcon className="w-4 h-4 text-green-500" /> Fixed Price Quotes</li>
            </ul>
          </div>
        </div>
      </motion.div>

  
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden group"
      >
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="relative z-10">
           <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md border border-white/20">
             <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
           </div>
           <h3 className="text-4xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">2x Faster</h3>
           <p className="text-gray-400">Delivery time compared to industry average.</p>
         </div>
      </motion.div>

    
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
        className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col justify-between group hover:border-primary-500/50 transition-colors"
      >
        <div>
          <h3 className="text-xl font-bold mb-2 dark:text-white">Post-Launch Care</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">We don't disappear after deployment.</p>
        </div>
        <div className="mt-6 flex items-center gap-4">
           <div className="flex -space-x-2">
             <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white dark:border-gray-800"></div>
             <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white dark:border-gray-800"></div>
           </div>
           <span className="text-sm font-bold text-primary-600 dark:text-primary-400">30 Days Free Support</span>
        </div>
      </motion.div>

  
      <motion.div 
         initial={{ opacity: 0, x: 20 }}
         whileInView={{ opacity: 1, x: 0 }}
         transition={{ delay: 0.4 }}
         viewport={{ once: true }}
         className="md:col-span-2 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="text-center md:text-left">
             <h3 className="text-2xl font-bold mb-2">Modern Tech Stack</h3>
             <p className="text-primary-100 max-w-md">We use React, Next.js, and TypeScript to ensure your site is scalable, secure, and lightning fast.</p>
           </div>
           <div className="flex gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <span className="font-mono font-bold text-xl">React</span>
              <span className="w-px h-6 bg-white/30"></span>
              <span className="font-mono font-bold text-xl">Node</span>
              <span className="w-px h-6 bg-white/30"></span>
              <span className="font-mono font-bold text-xl">AWS</span>
           </div>
        </div>
      </motion.div>
    </div>
  </div>
</section> */}


{/* ================= OPTION 2: SPLIT COMPARISON CARD ================= */}
<section className="py-24 bg-gray-50 dark:bg-gray-950 relative">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Text Content */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-primary-600 dark:text-primary-400 font-bold tracking-wider uppercase text-sm">The Difference</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-gray-900 dark:text-white">
          Stop settling for <br/>
          <span className="text-gray-400 decoration-gray-300 line-through decoration-4">average results.</span>
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          Most agencies use cookie-cutter templates and charge premium prices. We take a different approach: 
          <span className="font-bold text-gray-900 dark:text-white"> craftsmanship code, direct communication, and results that actually scale.</span>
        </p>
        
        <Link 
          to="/work"
          className="inline-flex items-center text-lg font-bold text-gray-900 dark:text-white hover:text-primary-500 transition-colors group"
        >
          See the proof in our portfolio
          <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
        </Link>
      </motion.div>

      {/* Right Comparison Card */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        {/* Abstract Glow Background */}
        <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl blur-2xl opacity-20 dark:opacity-40 animate-pulse"></div>

        <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
          
          {/* Header Row */}
          <div className="grid grid-cols-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
            <div className="p-6 text-center text-gray-500 font-bold text-sm uppercase tracking-wide">Others</div>
            <div className="p-6 text-center text-primary-600 dark:text-primary-400 font-bold text-sm uppercase tracking-wide bg-primary-50 dark:bg-primary-900/10">Us</div>
          </div>

          {/* Comparison Rows */}
          {[
            { label: "Design Strategy", bad: "Template Based", good: "User-Centric Custom" },
            { label: "Code Quality", bad: "Bloated / Slow", good: "Clean & High Performance" },
            { label: "Revisions", bad: "Strictly Limited", good: "Unlimited during Design" },
            { label: "Ownership", bad: "Recurring License Fees", good: "100% Yours Forever" },
          ].map((item, i) => (
            <div key={i} className="grid grid-cols-2 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              
              {/* Bad Side */}
              <div className="p-6 border-r border-gray-100 dark:border-gray-800 flex flex-col justify-center">
                 <span className="text-xs text-gray-400 font-medium mb-1 lg:hidden">Others</span>
                 <div className="flex items-center text-gray-500 dark:text-gray-500 group-hover:text-red-400 transition-colors">
                   <XMarkIcon className="w-5 h-5 mr-3 shrink-0 opacity-50" />
                   <span className="text-sm md:text-base">{item.bad}</span>
                 </div>
              </div>

              {/* Good Side */}
              <div className="p-6 flex flex-col justify-center bg-primary-50/10 dark:bg-primary-900/5 relative overflow-hidden">
                 <div className="absolute left-0 top-0 w-1 h-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <span className="text-xs text-primary-400 font-medium mb-1 lg:hidden">Us</span>
                 <div className="flex items-center text-gray-900 dark:text-white font-semibold">
                   <CheckIcon className="w-5 h-5 mr-3 shrink-0 text-primary-500" />
                   <span className="text-sm md:text-base">{item.good}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
</section>

      {/* ================= UPDATE 2: INVESTMENT PAGE (Pricing) ================= */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Investment Plans</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Transparent pricing with no hidden fees. Choose the package that fits your goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {investmentPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className={cn(
                  "relative p-8 rounded-3xl border flex flex-col transition-all duration-300",
                  plan.popular 
                    ? "bg-white dark:bg-gray-800 border-primary-500 shadow-2xl scale-105 z-10" 
                    : "bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-800"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                  <div className="text-4xl font-black text-gray-900 dark:text-white mb-2">{plan.price}</div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <CheckIcon className={cn("w-5 h-5 shrink-0", plan.popular ? "text-primary-500" : "text-gray-400")} />
                      <span className="text-gray-600 dark:text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={CALENDLY_LINK} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "w-full py-3 rounded-xl font-bold text-center transition-colors",
                    plan.popular 
                      ? "bg-primary-600 hover:bg-primary-700 text-white shadow-lg" 
                      : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-primary-500 hover:text-primary-500 text-gray-700 dark:text-gray-300"
                  )}
                >
                  Choose {plan.name}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= UPDATE 3: CLARIFICATIONS (FAQ) ================= */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Clarifications</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Answers to questions you might have before we start.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-gray-50 dark:bg-gray-900/50"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{faq.question}</span>
                  <div className={`p-2 rounded-full transition-colors ${openFaq === index ? 'bg-primary-100 text-primary-600' : 'bg-gray-200 dark:bg-gray-800 text-gray-500'}`}>
                    {openFaq === index ? <MinusIcon className="w-5 h-5" /> : <PlusIcon className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-200 dark:border-gray-800/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        <div className="hidden md:block">
        <ScrollAnimation/>
      </div>
      {/* ================= CTA SECTION ================= */}
      <CTASection/>
    </div>
  );
};

export default Home;