// src/pages/About.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { FiAward, FiUsers, FiHome, FiClock } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'

const About = () => {
  const stats = [
    { icon: FiAward, value: '15+', label: 'Awards Won' },
    { icon: FiUsers, value: '500+', label: 'Happy Residents' },
    { icon: FiHome, value: '200+', label: 'Luxury Units' },
    { icon: FiClock, value: '10+', label: 'Years Excellence' },
  ]

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="About Elegance Heights"
          subtitle="Our Story"
          centered
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
                  alt="Elegance Heights Building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-gold/20 backdrop-blur-sm border border-gold/30 flex items-center justify-center">
                <span className="heading-serif text-2xl font-bold text-gold">Since 2014</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h3 className="heading-serif text-3xl font-bold text-charcoal">
              Redefining Urban Luxury
            </h3>
            <p className="text-warm-gray leading-relaxed">
              Elegance Heights is more than just a residence — it's a statement. Nestled in the heart of the city's most prestigious neighborhood, our development combines timeless architectural design with world-class amenities.
            </p>
            <p className="text-warm-gray leading-relaxed">
              Every detail has been meticulously crafted to offer an unparalleled living experience. From the grand lobby to the private rooftop gardens, we've created a sanctuary where luxury meets comfort.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/50 text-center"
                >
                  <stat.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                  <div className="heading-serif text-2xl font-bold text-charcoal">
                    {stat.value}
                  </div>
                  <div className="text-sm text-warm-gray">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About