// src/components/sections/About.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiAward, FiUsers, FiHome, FiClock } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle'

const About = () => {
  const stats = [
    { icon: FiAward, value: '15+', label: 'Awards' },
    { icon: FiUsers, value: '500+', label: 'Residents' },
    { icon: FiHome, value: '200+', label: 'Units' },
    { icon: FiClock, value: '10+', label: 'Years' },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionTitle
              title="Where Luxury Meets Comfort"
              subtitle="About Elegance Heights"
              centered={false}
              className="mb-6"
            />
            <p className="text-warm-gray leading-relaxed mb-4">
              Elegance Heights is a premier residential destination that redefines
              urban living. Nestled in a prime location, our development offers
              a harmonious blend of sophistication, comfort, and convenience.
            </p>
            <p className="text-warm-gray leading-relaxed mb-6">
              Every residence is meticulously designed with attention to detail,
              featuring premium finishes, expansive views, and state-of-the-art
              amenities that cater to your every need.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-gold heading-serif">
                    {stat.value}
                  </div>
                  <div className="text-xs text-warm-gray">{stat.label}</div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary mt-6 text-sm">
              Learn More
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop"
                alt="Elegance Heights Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gold/90 backdrop-blur-sm text-white px-6 py-4 rounded-2xl shadow-xl">
              <div className="heading-serif text-xl font-bold">Luxury Living</div>
              <div className="text-sm text-white/80">Since 2014</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About