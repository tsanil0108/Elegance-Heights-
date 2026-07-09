// src/components/layout/Footer.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
} from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Quick Links': [
      { name: 'About Us', path: '/about' },
      { name: 'Amenities', path: '/amenities' },
      { name: 'Floor Plans', path: '/floor-plans' },
      { name: 'Gallery', path: '/gallery' },
    ],
    'Resources': [
      { name: 'Brochure', path: '#' },
      { name: 'Price List', path: '#' },
      { name: 'FAQ', path: '#' },
      { name: 'Privacy Policy', path: '#' },
    ],
  }

  const socialIcons = [
    { Icon: FiFacebook, href: '#', label: 'Facebook' },
    { Icon: FiInstagram, href: '#', label: 'Instagram' },
    { Icon: FiTwitter, href: '#', label: 'Twitter' },
    { Icon: FiYoutube, href: '#', label: 'YouTube' },
  ]

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="container-custom">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-white font-serif text-xl font-bold">
                EH
              </div>
              <span className="heading-serif text-2xl font-bold tracking-wide text-white">
                Elegance <span className="text-gold">Heights</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              Where luxury meets elegance. Experience the pinnacle of sophisticated living in the heart of the city.
            </p>
            <div className="flex space-x-3 pt-2">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-lg mb-4 heading-serif">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/60 hover:text-gold transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4 heading-serif">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm">
                <FiMapPin className="text-gold mt-0.5 flex-shrink-0" size={18} />
                <span className="text-white/60">
                  123 Luxury Boulevard,<br />
                  Downtown District, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <FiPhone className="text-gold flex-shrink-0" size={18} />
                <span className="text-white/60">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <FiMail className="text-gold flex-shrink-0" size={18} />
                <span className="text-white/60">info@eleganceheights.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-white/40">
          <p>
            &copy; {currentYear} Elegance Heights. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Crafted with <span className="text-gold">✦</span> by Elegance Studios
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer