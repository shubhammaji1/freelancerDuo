import React from 'react';
import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/24/solid';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  companyLogo?: string;
  project: string;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Michael Rodriguez',
      role: 'CEO',
      company: 'TechStart Inc.',
      content: 'Working with FreelanceDuo was an absolute game-changer for our startup. They delivered a stunning web application that exceeded our expectations. Their attention to detail and commitment to quality is unmatched.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'SaaS Dashboard Development'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'Growth Labs',
      content: 'The team transformed our outdated website into a modern, high-converting platform. Our online sales increased by 300% within the first month of launch. Highly recommended!',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'E-commerce Platform'
    },
    {
      id: '3',
      name: 'David Chen',
      role: 'Founder',
      company: 'FitLife App',
      content: 'FreelanceDuo built our fitness tracking app from concept to App Store launch. The app has received outstanding reviews and has been downloaded over 10,000 times in just two months.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'Mobile App Development'
    },
    {
      id: '4',
      name: 'Emily Watson',
      role: 'Creative Director',
      company: 'Design Studios',
      content: 'The UI/UX design work was exceptional. They understood our brand perfectly and created an interface that our users absolutely love. The collaboration process was smooth and professional.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'UI/UX Design'
    },
    {
      id: '5',
      name: 'James Thompson',
      role: 'Restaurant Owner',
      company: 'Bella Cucina',
      content: 'The restaurant management system they built has revolutionized our operations. We can now handle reservations, orders, and inventory seamlessly across all our locations.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'Restaurant Management System'
    },
    {
      id: '6',
      name: 'Lisa Park',
      role: 'Education Director',
      company: 'LearnHub Academy',
      content: 'Our online learning platform has been a tremendous success thanks to their expertise. The video streaming and interactive features work flawlessly, and our students love the experience.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
      project: 'E-learning Platform'
    }
  ];

  const stats = [
    { number: '50+', label: 'Happy Clients', icon: '😊' },
    { number: '4.9/5', label: 'Average Rating', icon: '⭐' },
    { number: '100%', label: 'Project Success Rate', icon: '🎯' },
    { number: '24/7', label: 'Support Available', icon: '🚀' }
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
              Client Testimonials
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with us 
              and the results we've achieved together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
                <div className="text-4xl">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-yellow-500">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Real feedback from real clients who have experienced the quality and dedication we bring to every project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Project Tag */}
                <div className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  {testimonial.project}
                </div>

                {/* Client Info */}
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-8 h-8 text-yellow-400" />
                ))}
              </div>
              
              <blockquote className="text-2xl md:text-3xl font-light text-gray-700 dark:text-gray-300 italic mb-8">
                "FreelanceDuo doesn't just deliver projects; they deliver partnerships. 
                Their technical expertise combined with their understanding of business needs 
                makes them invaluable partners in digital transformation."
              </blockquote>
              
              <div className="flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Robert Kim"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div className="text-left">
                  <h4 className="text-xl font-semibold">Robert Kim</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    CTO, InnovateTech Solutions
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Logos */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl font-semibold mb-8 text-gray-600 dark:text-gray-300">
              Trusted by companies of all sizes
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60 dark:opacity-40">
              {/* Placeholder company logos - in a real project, these would be actual client logos */}
              {[
                'TechStart Inc.',
                'Growth Labs',
                'FitLife App',
                'Design Studios',
                'Bella Cucina',
                'LearnHub Academy'
              ].map((company, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-700 h-16 rounded-lg flex items-center justify-center shadow-sm"
                >
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Let's create something amazing together and add your success story to our growing list of satisfied clients.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transform transition-all duration-300 inline-block"
            >
              Start Your Project Today
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;