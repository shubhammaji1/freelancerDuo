import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  technologies: string[];
  startingPrice: string;
  deliveryTime: string;
  icon: string;
}

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      id: 'web-development',
      title: 'Web Development',
      shortDescription: 'Full-stack web applications built with modern technologies',
      fullDescription: 'We create powerful, scalable web applications that drive your business forward. Our full-stack development approach ensures seamless integration between frontend and backend systems, delivering exceptional user experiences.',
      features: [
        'Responsive Design',
        'Performance Optimization',
        'SEO Optimization',
        'API Integration',
        'Database Design',
        'Security Implementation'
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS'],
      startingPrice: '$2,500',
      deliveryTime: '2-4 weeks',
      icon: '🚀'
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      shortDescription: 'Beautiful, intuitive designs that users love',
      fullDescription: 'Our design process focuses on understanding your users and creating interfaces that are both beautiful and functional. We combine user research, visual design, and prototyping to deliver exceptional digital experiences.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design',
        'Design System Creation',
        'Usability Testing',
        'Brand Integration'
      ],
      technologies: ['Figma', 'Adobe Creative Suite', 'Principle', 'InVision'],
      startingPrice: '$1,500',
      deliveryTime: '1-3 weeks',
      icon: '🎨'
    },
    {
      id: 'mobile-apps',
      title: 'Mobile Applications',
      shortDescription: 'Native and cross-platform mobile applications',
      fullDescription: 'We develop mobile applications that provide seamless experiences across iOS and Android platforms. Whether you need a native app or cross-platform solution, we deliver high-quality mobile experiences.',
      features: [
        'Cross-platform Development',
        'Native Performance',
        'App Store Optimization',
        'Push Notifications',
        'Offline Functionality',
        'Analytics Integration'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      startingPrice: '$3,500',
      deliveryTime: '3-6 weeks',
      icon: '📱'
    },
    {
      id: 'e-commerce',
      title: 'E-commerce Solutions',
      shortDescription: 'Complete online stores with payment integration',
      fullDescription: 'Build your online business with our comprehensive e-commerce solutions. From product catalogs to payment processing, we create secure, scalable online stores that convert visitors into customers.',
      features: [
        'Product Management',
        'Payment Gateway Integration',
        'Inventory Management',
        'Order Processing',
        'Customer Analytics',
        'Multi-platform Support'
      ],
      technologies: ['Shopify', 'WooCommerce', 'Stripe', 'PayPal'],
      startingPrice: '$3,000',
      deliveryTime: '3-5 weeks',
      icon: '🛒'
    },
    {
      id: 'consulting',
      title: 'Technical Consulting',
      shortDescription: 'Expert guidance for your technical challenges',
      fullDescription: 'Get expert advice on technology decisions, architecture planning, and technical strategy. Our consulting services help you make informed decisions and avoid costly mistakes in your digital projects.',
      features: [
        'Technology Assessment',
        'Architecture Planning',
        'Code Review',
        'Performance Auditing',
        'Security Analysis',
        'Scalability Planning'
      ],
      technologies: ['Various based on needs'],
      startingPrice: '$150/hour',
      deliveryTime: 'Flexible',
      icon: '💡'
    },
    {
      id: 'maintenance',
      title: 'Maintenance & Support',
      shortDescription: '24/7 support and maintenance for your applications',
      fullDescription: 'Keep your applications running smoothly with our comprehensive maintenance and support services. We provide ongoing updates, security patches, and technical support to ensure your digital assets remain secure and performant.',
      features: [
        '24/7 Monitoring',
        'Security Updates',
        'Performance Optimization',
        'Bug Fixes',
        'Feature Updates',
        'Technical Support'
      ],
      technologies: ['All supported platforms'],
      startingPrice: '$500/month',
      deliveryTime: 'Ongoing',
      icon: '🔧'
    }
  ];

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
              Our Services
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive digital solutions tailored to your business needs. 
              From concept to deployment, we've got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 dark:border-gray-700 group"
                onClick={() => setSelectedService(service)}
              >
                <motion.div 
                  className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotateY: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {service.shortDescription}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span>From {service.startingPrice}</span>
                  <span>{service.deliveryTime}</span>
                </div>
                <motion.button 
                  className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn More
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{selectedService.icon}</span>
                    <h2 className="text-3xl font-bold">{selectedService.title}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <XMarkIcon className="w-6 h-6" />
                  </button>
                </div>

                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  {selectedService.fullDescription}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">What's Included</h3>
                    <ul className="space-y-2">
                      {selectedService.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Technologies</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedService.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-3 py-1 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="font-semibold">Starting Price:</span>
                        <span className="text-yellow-600 dark:text-yellow-400 font-bold">
                          {selectedService.startingPrice}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Delivery Time:</span>
                        <span className="text-yellow-600 dark:text-yellow-400 font-bold">
                          {selectedService.deliveryTime}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      // Navigate to contact page with service pre-selected
                      window.location.href = `/contact?service=${selectedService.id}`;
                    }}
                    className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  >
                    Get Quote
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="flex-1 border-2 border-gray-300 dark:border-gray-600 font-semibold py-3 rounded-lg hover:border-yellow-500 hover:text-yellow-500 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Common questions about our services and process.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'How long does a typical project take?',
                answer: 'Project timelines vary based on complexity and scope. Simple websites typically take 2-3 weeks, while complex applications can take 2-3 months. We provide detailed timelines during the planning phase.'
              },
              {
                question: 'Do you provide ongoing maintenance?',
                answer: 'Yes! We offer comprehensive maintenance packages that include security updates, performance monitoring, bug fixes, and feature enhancements to keep your application running smoothly.'
              },
              {
                question: 'What is your development process?',
                answer: 'We follow a structured process: Discovery & Planning, Design & Prototyping, Development & Testing, Launch & Deployment, and Ongoing Support. You\'ll receive regular updates throughout the process.'
              },
              {
                question: 'Can you work with our existing team?',
                answer: 'Absolutely! We\'re experienced in collaborating with existing development teams and can integrate seamlessly into your workflow, whether as consultants or additional development resources.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;