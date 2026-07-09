// src/pages/Home.jsx
import React from 'react'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Amenities from '../components/sections/Amenities'
import FloorPlans from '../components/sections/FloorPlans'
import Gallery from '../components/sections/Gallery'
import Testimonials from '../components/sections/Testimonials'
import Location from '../components/sections/Location'
import Contact from '../components/sections/Contact'

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Amenities />
      <FloorPlans />
      <Gallery />
      <Testimonials />
      <Location />
      <Contact />
    </>
  )
}

export default Home