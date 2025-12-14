import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, ArrowTopRightOnSquareIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  features: string[];
  challenges: string[];
  results: string[];
}

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce'];

  const projects: Project[] = [
    // {
    //   id: 'ecommerce-platform',
    //   title: 'E-commerce Platform',
    //   category: 'E-commerce',
    //   description: 'Full-featured online store with payment integration',
    //   fullDescription: 'A comprehensive e-commerce platform built for a growing retail business, featuring advanced product management, secure payment processing, and real-time analytics.',
    //   technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
    //   image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   liveUrl: 'https://example-store.com',
    //   githubUrl: 'https://github.com/example/ecommerce',
    //   features: [
    //     'Product catalog with search and filtering',
    //     'Shopping cart and checkout process',
    //     'Payment gateway integration',
    //     'Order management system',
    //     'Customer account dashboard',
    //     'Admin panel for inventory management'
    //   ],
    //   challenges: [
    //     'Implementing secure payment processing',
    //     'Optimizing for mobile performance',
    //     'Building scalable inventory system'
    //   ],
    //   results: [
    //     '300% increase in online sales',
    //     '50% reduction in cart abandonment',
    //     '99.9% uptime reliability'
    //   ]
    // },
    {
      id: 'fitness-app',
      title: 'Fitness Tracking App',
      category: 'Mobile Apps',
      description: 'Cross-platform mobile app for fitness enthusiasts',
      fullDescription: 'A comprehensive fitness tracking application that helps users monitor their workouts, track progress, and achieve their health goals with personalized recommendations.',
      technologies: ['React Native', 'Firebase', 'Redux', 'Chart.js'],
      image: 'images/fitness.png',
      liveUrl: 'https://app.fittrack.com',
      features: [
        'Workout tracking and planning',
        'Progress visualization with charts',
        'Social features and challenges',
        'Nutrition tracking',
        'Wearable device integration',
        'Personalized recommendations'
      ],
      challenges: [
        'Real-time data synchronization',
        'Battery optimization for tracking',
        'Cross-platform consistency'
      ],
      results: [
        '10,000+ downloads in first month',
        '4.8/5 app store rating',
        '85% user retention rate'
      ]
    },
    {
      id: 'portfolio-website',
      title: 'Creative Portfolio Website',
      category: 'Web Development',
      description: 'Modern portfolio site for a creative agency',
      fullDescription: 'A stunning portfolio website designed for a creative agency, featuring smooth animations, interactive galleries, and a content management system for easy updates.',
      technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'Contentful'],
      image: 'images/portfolio.png',
      liveUrl: 'https://creative-agency.com',
      githubUrl: 'https://github.com/example/portfolio',
      features: [
        'Interactive project gallery',
        'Smooth scroll animations',
        'Content management system',
        'Contact form integration',
        'SEO optimization',
        'Mobile-responsive design'
      ],
      challenges: [
        'Complex animation sequences',
        'Performance optimization',
        'Cross-browser compatibility'
      ],
      results: [
        '200% increase in client inquiries',
        '40% longer average session duration',
        'Featured in design showcases'
      ]
    },
    {
      id: 'dashboard-design',
      title: 'Analytics Dashboard',
      category: 'UI/UX Design',
      description: 'Data visualization dashboard for SaaS platform',
      fullDescription: 'A comprehensive analytics dashboard designed for a SaaS platform, featuring complex data visualizations, user-friendly interface, and customizable reporting tools.',
      technologies: ['Figma', 'React', 'D3.js', 'Material-UI'],
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://analytics-dashboard.com',
      features: [
        'Real-time data visualization',
        'Customizable widgets',
        'Export and sharing capabilities',
        'Multi-user permissions',
        'Responsive design',
        'Dark/light theme toggle'
      ],
      challenges: [
        'Handling large datasets',
        'Complex user permissions',
        'Real-time updates'
      ],
      results: [
        '60% improvement in user engagement',
        '90% customer satisfaction score',
        'Reduced support tickets by 40%'
      ]
    },
    {
      id: 'restaurant-app',
      title: 'Restaurant Management App',
      category: 'Web Development',
      description: 'Complete solution for restaurant operations',
      fullDescription: 'A comprehensive restaurant management system that handles everything from table reservations and order management to inventory tracking and staff scheduling.',
      technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Socket.io'],
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://restaurant-mgmt.com',
      features: [
        'Table reservation system',
        'Order management',
        'Inventory tracking',
        'Staff scheduling',
        'Real-time notifications',
        'Sales analytics'
      ],
      challenges: [
        'Real-time order synchronization',
        'Complex business logic',
        'Multi-location support'
      ],
      results: [
        '25% increase in table turnover',
        '30% reduction in order errors',
        'Streamlined operations across 5 locations'
      ]
    },
    {
      id: 'learning-platform',
      title: 'Online Learning Platform',
      category: 'Web Development',
      description: 'Interactive e-learning platform with video streaming',
      fullDescription: 'A modern online learning platform featuring video streaming, interactive quizzes, progress tracking, and a comprehensive course management system for educators and students.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS S3', 'WebRTC'],
      image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
      liveUrl: 'https://learn-platform.com',
      features: [
        'Video streaming and playback',
        'Interactive quizzes and assignments',
        'Progress tracking',
        'Discussion forums',
        'Certificate generation',
        'Course marketplace'
      ],
      challenges: [
        'Video streaming optimization',
        'Scalable content delivery',
        'Real-time collaboration features'
      ],
      results: [
        '5,000+ enrolled students',
        '95% course completion rate',
        '$100K+ in course sales'
      ]
    }
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Showcasing our best work and the innovative solutions we've delivered for clients across various industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-10 bg-white dark:bg-gray-900 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-yellow-600 dark:text-yellow-400 font-semibold mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-gray-500 dark:text-gray-400 text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                    <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                      View Project
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <div className="text-yellow-600 dark:text-yellow-400 font-semibold mb-2">
                      {selectedProject.category}
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{selectedProject.title}</h2>
                  </div>
                  <div className="flex space-x-3 mt-4 md:mt-0">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-2 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                      >
                        <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 border-2 border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg font-semibold hover:border-yellow-500 hover:text-yellow-500 transition-all duration-300"
                      >
                        <CodeBracketIcon className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  {selectedProject.fullDescription}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Key Features</h3>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Challenges</h3>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <span className="text-gray-600 dark:text-gray-300">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Results</h3>
                    <ul className="space-y-2">
                      {selectedProject.results.map((result, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <span className="text-gray-600 dark:text-gray-300">{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together. Contact us to discuss your project requirements.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transform transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Start Your Project</span>
              <ArrowTopRightOnSquareIcon className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;