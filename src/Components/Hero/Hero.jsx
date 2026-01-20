import React from 'react'
import './Hero.css'
import profile_image from '../../assets/profile_img.jpg'

const Hero = () => {
  return (
    <div id="home" className='hero fade-in'>
        <h1>I'm <span>SaiPraveen</span>, a frontend developer based in Thullur, Andhra Pradesh, India</h1>
        <img src={profile_image} alt="" />
        <p>I am a passionate frontend developer with 2 years of experience in building responsive web applications using React, JavaScript, and modern web technologies.</p>
        <div className="hero-action">
            <a href="https://www.linkedin.com/in/sai-praveen-99b972332/" target="_blank" rel="noopener noreferrer" className="hero-connect">Connect With Me</a>
            <a href="#contact" className="hero-resume">My resume</a>
        </div>
    </div>
  )
}

export default Hero
