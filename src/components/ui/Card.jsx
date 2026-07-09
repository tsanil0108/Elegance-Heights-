// src/components/ui/Card.jsx
import React from 'react'
import { motion } from 'framer-motion'

const Card = ({
  children,
  className = '',
  hover = true,
  animate = true,
  ...props
}) => {
  const base = 'bg-white rounded-2xl shadow-lg overflow-hidden'
  const hoverClasses = hover ? 'hover:shadow-2xl hover:-translate-y-1 transition-all duration-300' : ''
  const Wrapper = animate ? motion.div : 'div'

  return (
    <Wrapper
      initial={animate ? { opacity: 0, y: 20 } : undefined}
      whileInView={animate ? { opacity: 1, y: 0 } : undefined}
      viewport={animate ? { once: true } : undefined}
      transition={animate ? { duration: 0.5 } : undefined}
      className={`${base} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Wrapper>
  )
}

export default Card