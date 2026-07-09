// src/components/sections/Hero.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiChevronDown, FiPlay } from 'react-icons/fi'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=900&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-gold text-sm font-medium tracking-[0.2em] uppercase mb-4 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
              Luxury Living Redefined
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="heading-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]"
          >
            Elevate Your
            <br />
            <span className="text-gold">Everyday Life</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg text-white/80 leading-relaxed max-w-lg"
          >
            Discover unparalleled elegance at Elegance Heights — where timeless
            architecture meets modern comfort in the heart of the city.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link to="/contact" className="btn-primary">
              Explore Residences
            </Link>
            <button className="inline-flex items-center gap-2 text-white hover:text-gold transition-colors duration-300">
              <div className="w-10 h-10 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-gold hover:bg-gold/20 transition-all duration-300">
                <FiPlay size={16} className="ml-0.5" />
              </div>
              <span className="text-sm font-medium">Virtual Tour</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-white/40 flex flex-col items-center gap-1 text-xs uppercase tracking-wider"
        >
          <span>Scroll</span>
          <FiChevronDown size={20} />
        </motion.div>
      </motion.div>

      {/* Floating Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-20 right-8 z-10 hidden lg:block"
      >
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 text-center">
          <div className="heading-serif text-3xl font-bold text-gold">15+</div>
          <div className="text-xs text-white/60">Years of Excellence</div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero