// src/components/sections/Amenities.jsx
import React from 'react'
import { Link } from 'react-router-dom'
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
import SectionTitle from '../ui/SectionTitle'

const Amenities = () => {
  const amenities = [
    { icon: FiDroplet, title: 'Infinity Pool' },
    { icon: FiWind, title: 'Spa & Wellness' },
    { icon: FiCoffee, title: 'Lobby Lounge' },
    { icon: FiActivity, title: 'Sports Club' },
    { icon: FiBookOpen, title: 'Library' },
    { icon: FiUsers, title: 'Event Hall' },
    { icon: FiShield, title: '24/7 Security' },
    { icon: FiWifi, title: 'High-Speed Internet' },
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="World-Class Amenities"
          subtitle="Designed for Your Lifestyle"
          centered
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-white/50"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                <amenity.icon className="w-7 h-7 text-gold" />
              </div>
              <h4 className="font-semibold text-charcoal text-sm">{amenity.title}</h4>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/amenities" className="btn-outline text-sm">
            View All Amenities
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Amenities