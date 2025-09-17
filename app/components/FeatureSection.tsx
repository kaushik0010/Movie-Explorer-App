'use client';

import { motion } from 'framer-motion';

const features = [
  { 
    title: 'Vast Movie Library', 
    description: 'Access thousands of movies from the TMDB database, updated daily.',
    icon: '🎬'
  },
  { 
    title: 'Instant Search', 
    description: 'Find any movie in an instant with our powerful, real-time search.',
    icon: '🔍'
  },
  { 
    title: 'Personalized Favorites', 
    description: 'Log in to save movies to your personal watchlist and never lose track.',
    icon: '❤️'
  },
];

export default function FeatureSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
            Powerful Features
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Discover what makes Movie Explorer the ultimate destination for film enthusiasts
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-amber-400/30 transition-all duration-500 hover:-translate-y-2 shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              {/* Background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500"></div>
              
              {/* Icon container */}
              <div className="relative z-10 flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-2xl shadow-lg">
                  {feature.icon}
                </div>
              </div>
              
              {/* Content */}
              <div className="relative z-10 text-center">
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-amber-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              
              {/* Hover indicator */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-amber-400 to-rose-400 group-hover:w-3/4 transition-all duration-500 rounded-t-full"></div>
            </motion.div>
          ))}
        </div>

        {/* Decorative element */}
        <motion.div 
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="h-1 w-24 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}