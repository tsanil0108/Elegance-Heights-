// src/components/sections/FloorPlans.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMaximize, FiUsers } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle'

const FloorPlans = () => {
  const plans = [
    {
      name: 'The Grand Suite',
      type: '3 BHK',
      size: '2,450 sq. ft.',
      occupants: '4-6',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    },
    {
      name: 'The Executive',
      type: '2 BHK',
      size: '1,800 sq. ft.',
      occupants: '3-4',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
    },
    {
      name: 'The Classic',
      type: '1 BHK',
      size: '1,200 sq. ft.',
      occupants: '2-3',
      image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&h=300&fit=crop',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          title="Choose Your Perfect Space"
          subtitle="Floor Plans"
          centered
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="heading-serif text-xl font-bold text-charcoal">
                    {plan.name}
                  </h4>
                  <span className="text-xs font-semibold text-gold bg-gold/10 px-3 py-1 rounded-full">
                    {plan.type}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-warm-gray">
                  <span className="flex items-center gap-1">
                    <FiMaximize size={14} className="text-gold" />
                    {plan.size}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiUsers size={14} className="text-gold" />
                    {plan.occupants}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/floor-plans" className="btn-primary text-sm">
            View All Floor Plans
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FloorPlans