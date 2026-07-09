// src/components/sections/Location.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { FiMapPin, FiNavigation } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle'

const Location = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="Prime Location"
          subtitle="In the Heart of the City"
          centered
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="heading-serif text-2xl font-bold text-charcoal">
              Experience Urban Convenience
            </h3>
            <p className="text-warm-gray leading-relaxed">
              Located in one of the most prestigious neighborhoods, Elegance Heights
              offers unparalleled access to the city's best dining, shopping,
              entertainment, and cultural destinations.
            </p>

            <div className="space-y-4">
              {[
                '5 min to Downtown Business District',
                '10 min to International Airport',
                '2 min to Metro Station',
                'Surrounded by Parks & Green Spaces',
                'Premium Schools & Hospitals nearby',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-sm text-charcoal">
                  <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-gold" size={12} />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary text-sm gap-2">
              <FiNavigation size={16} />
              Get Directions
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="aspect-[4/3] bg-gray-200 relative">
              <img
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&h=600&fit=crop"
                alt="Location Map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center text-white shadow-2xl animate-pulse">
                  <FiMapPin size={28} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Location