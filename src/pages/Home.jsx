import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Banks from '../components/Bank'
import About from '../components/About'
import Features from '../components/Features'
import FAQ from '../components/Faqs'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Banks />
      <About />
      <Features />
      <FAQ />
      <Footer />
      
    </div>
  )
}

export default Home
