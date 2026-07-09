// src/pages/FloorPlans.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMaximize, FiUsers, FiHome, FiCheck } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'

const FloorPlans = () => {
  const [activePlan, setActivePlan] = useState(0)

  const plans = [
    {
      name: 'The Grand Suite',
      type: '3 BHK',
      size: '2,450 sq. ft.',
      occupants: '4-6',
      price: '₹4.2 Cr',
      features: ['Private Terrace', 'Walk-in Closet', 'Jacuzzi', 'Study Room'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
    },
    {
      name: 'The Executive',
      type: '2 BHK',
      size: '1,800 sq. ft.',
      occupants: '3-4',
      price: '₹2.8 Cr',
      features: ['Balcony', 'Modular Kitchen', 'Smart Home', 'Parking'],
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
    },
    {
      name: 'The Classic',
      type: '1 BHK',
      size: '1,200 sq. ft.',
      occupants: '2-3',
      price: '₹1.6 Cr',
      features: ['City View', 'Fully Furnished', 'Gym Access', 'Storage'],
      image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600&h=400&fit=crop',
    },
    {
      name: 'The Penthouse',
      type: '4 BHK',
      size: '3,800 sq. ft.',
      occupants: '6-8',
      price: '₹8.5 Cr',
      features: ['Rooftop Pool', 'Private Elevator', 'Home Theater', 'Wine Cellar'],
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
    },
  ]

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="Explore Our Floor Plans"
          subtitle="Find Your Perfect Space"
          centered
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {plans.map((plan, index) => (
            <button
              key={index}
              onClick={() => setActivePlan(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activePlan === index
                  ? 'bg-gold text-white shadow-lg'
                  : 'bg-white text-charcoal hover:bg-gold/10 shadow-md'
              }`}
            >
              {plan.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePlan}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-10 bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[4/3] lg:aspect-auto">
                <img
                  src={plans[activePlan].image}
                  alt={plans[activePlan].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-gold bg-gold/10 rounded-full">
                    {plans[activePlan].type}
                  </span>
                  <span className="text-sm text-warm-gray">|</span>
                  <span className="text-sm text-warm-gray">{plans[activePlan].size}</span>
                </div>
                <h3 className="heading-serif text-3xl font-bold text-charcoal">
                  {plans[activePlan].name}
                </h3>

                <div className="flex items-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2 text-warm-gray">
                    <FiUsers className="text-gold" />
                    <span>{plans[activePlan].occupants} occupants</span>
                  </div>
                  <div className="flex items-center gap-2 text-warm-gray">
                    <FiMaximize className="text-gold" />
                    <span>{plans[activePlan].size}</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {plans[activePlan].features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-charcoal">
                      <FiCheck className="text-gold flex-shrink-0" size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-sm text-warm-gray">Starting from</span>
                    <div className="heading-serif text-2xl font-bold text-gold">
                      {plans[activePlan].price}
                    </div>
                  </div>
                  <button className="btn-primary">View Details</button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default FloorPlans