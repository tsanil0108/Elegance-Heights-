// src/pages/Gallery.jsx
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import SectionTitle from '../components/ui/SectionTitle'

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const images = [
    { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', category: 'Exterior' },
    { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop', category: 'Interior' },
    { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', category: 'Interior' },
    { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', category: 'Exterior' },
    { src: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop', category: 'Interior' },
    { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop', category: 'Amenity' },
    { src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop', category: 'Amenity' },
    { src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop', category: 'Exterior' },
  ]

  const categories = ['All', ...new Set(images.map((img) => img.category))]
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredImages =
    activeCategory === 'All'
      ? images
      : images.filter((img) => img.category === activeCategory)

  const openLightbox = (index) => {
    const actualIndex = images.indexOf(filteredImages[index])
    setSelectedIndex(actualIndex)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedIndex(null)
    document.body.style.overflow = 'auto'
  }

  const navigateLightbox = (direction) => {
    if (selectedIndex === null) return
    let newIndex = selectedIndex + direction
    if (newIndex < 0) newIndex = images.length - 1
    if (newIndex >= images.length) newIndex = 0
    setSelectedIndex(newIndex)
  }

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title="Our Gallery"
          subtitle="A Visual Journey"
          centered
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold text-white shadow-lg'
                  : 'bg-white text-charcoal hover:bg-gold/10 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium bg-gold/80 px-3 py-1 rounded-full">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              >
                <FiX size={32} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  navigateLightbox(-1)
                }}
                className="absolute left-6 text-white/50 hover:text-white transition-colors p-2"
              >
                <FiChevronLeft size={40} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  navigateLightbox(1)
                }}
                className="absolute right-6 text-white/50 hover:text-white transition-colors p-2"
              >
                <FiChevronRight size={40} />
              </button>

              <motion.img
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                src={images[selectedIndex].src}
                alt="Lightbox"
                className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm">
                {selectedIndex + 1} / {images.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Gallery