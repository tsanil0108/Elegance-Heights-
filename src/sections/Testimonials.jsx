// src/components/sections/Testimonials.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah & Michael Chen',
      role: 'Residents since 2022',
      text: 'Elegance Heights has completely transformed our living experience. The attention to detail and the sense of community is unmatched.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Resident since 2021',
      text: 'The amenities and the location are absolutely perfect. We love the serene environment and the proximity to everything we need.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    },
    {
      name: 'James & Emma Wilson',
      role: 'Residents since 2023',
      text: 'Moving into Elegance Heights was the best decision we made. The quality of construction and the finishing touches are world-class.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          title="What Our Residents Say"
          subtitle="Testimonials"
          centered
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-cream rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-gold fill-gold" size={16} />
                ))}
              </div>
              <p className="text-charcoal leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                />
                <div>
                  <div className="font-semibold text-charcoal">{testimonial.name}</div>
                  <div className="text-sm text-warm-gray">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials