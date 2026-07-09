// src/components/ui/Button.jsx
import React from 'react'
import { motion } from 'framer-motion'

const Button = ({
  children,
  variant = 'primary',
  size = 'default',
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gold/50'

  const variants = {
    primary: 'bg-gold text-white hover:bg-gold-dark shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    outline: 'border-2 border-gold text-gold hover:bg-gold hover:text-white',
    ghost: 'text-gold hover:bg-gold/10',
  }

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    default: 'px-8 py-3 text-sm',
    lg: 'px-10 py-4 text-base',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default Button