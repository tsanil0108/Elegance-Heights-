// src/pages/Amenities.jsx
import React from 'react'
import { motion } from 'framer-motion'
import {
  FiDroplet,
  FiWind,
  FiCoffee,
  FiActivity,
  FiBookOpen,
  FiUsers,
  FiShield,
  FiWifi,
} from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'

const Amenities = () => {
  const amenitiesList = [
    { icon: FiDroplet, title: 'Infinity Pool', desc: 'Resort-style infinity pool with panoramic city views.' },
    { icon: FiWind, title: 'Spa & Wellness', desc: 'Full-service spa, sauna, and state-of-the-art fitness center.' },
    { icon: FiCoffee, title: 'Lobby Lounge', desc: 'Elegant lounge with complimentary coffee and concierge.' },
    { icon: FiActivity, title: 'Sports Club', desc: 'Tennis courts, basketball court, and yoga studio.' },
    { icon: FiBookOpen, title: 'Library', desc: 'Quiet reading room with curated book collection.' },
    { icon: FiUsers, title: 'Event Hall', desc: 'Grand ballroom for private events and gatherings.' },
    { icon: FiShield, title: '24/7 Security', desc: 'Round-the-clock security with CCTV and gated access.' },
    { icon: FiWifi, title: 'High-Speed Internet', desc: 'Fiber-optic internet throughout the property.' },
  ]

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="World-Class Amenities"
          subtitle="Everything You Need"
          centered
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-warm-gray max-w-2xl mx-auto mt-4 mb-12"
        >
          Experience a lifestyle of unparalleled convenience and luxury with our curated selection of amenities.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenitiesList.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/50"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                <amenity.icon className="w-7 h-7 text-gold" />
              </div>
              <h4 className="heading-serif text-lg font-semibold text-charcoal mb-2">
                {amenity.title}
              </h4>
              <p className="text-sm text-warm-gray leading-relaxed">
                {amenity.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Amenities