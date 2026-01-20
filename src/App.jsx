import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Experience from './Components/Experience/Experience'
import Skills from './Components/Skills/Skills'
import Services from './Components/Services/Services'
import MyWork from './Components/MyWork/MyWork'
import CaseStudies from './Components/CaseStudies/CaseStudies'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Services />
      <MyWork />
      <CaseStudies />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
