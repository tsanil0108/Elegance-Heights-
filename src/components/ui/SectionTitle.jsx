// src/components/ui/SectionTitle.jsx
import React from 'react'
import { motion } from 'framer-motion'

const SectionTitle = ({
  title,
  subtitle,
  centered = true,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`${centered ? 'text-center' : ''} ${className}`}
    >
      {subtitle && (
        <span className="inline-block text-sm font-medium tracking-widest uppercase text-gold mb-2">
          {subtitle}
        </span>
      )}
      <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal">
        {title}
      </h2>
      <div className={`w-20 h-1 bg-gold rounded-full mt-4 ${centered ? 'mx-auto' : ''}`} />
    </motion.div>
  )
}

export default SectionTitle