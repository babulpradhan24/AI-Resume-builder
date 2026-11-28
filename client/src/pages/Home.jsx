import React from 'react'

import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import HowToUse from '../components/home/HowToUse'
import Testimonial from '../components/home/Testimonial'
import AboutProject from '../components/home/AboutProject'
import Contact from '../components/home/Contact'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/home/Footer'


const Home = () => {
  return (
    <div className='dark:bg-slate-900'>

        <Hero />
        <Features/>
        <HowToUse />
        <Testimonial/>
        <AboutProject />
        <Contact />
        <CallToAction/>
        <Footer/>
        
    </div>
  )
}

export default Home