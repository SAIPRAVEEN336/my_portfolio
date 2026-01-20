
import React from 'react'
import '../Navbar.css'
const Navbar = () => {
  return (
    <div className='navbar'>
        <ul className="nav-menu">

            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Project</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#case-studies">Case Studies</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#experience">Experience</a></li>
        </ul>
      
    <a href="https://www.linkedin.com/in/sai-praveen-99b972332/" target="_blank" rel="noopener noreferrer" className="nav-connect">Connect With Me</a>
    </div>
  )
}

export default Navbar
