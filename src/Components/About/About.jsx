import React from 'react'
import './About.css'
import profile_image from '../../assets/profile_aboutme.jpg'
import case_studies_data from '../CaseStudies/case_studies_data'

const About = () => {
  return (
    <div id="about" className='about fade-in'>
        <div className="about-title">
            <h1>About me</h1>
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_image} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am an experienced Frontend Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</p>
                    <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.</p>
                </div>
                <div className="about-case-studies">
                    <h2>Recent Case Studies</h2>
                    <div className="case-studies-list">
                        {case_studies_data.slice(0, 2).map((study, index) => (
                            <div key={index} className="case-study-item">
                                <h3>{study.title}</h3>
                                <p><strong>Problem:</strong> {study.problem}</p>
                                <p><strong>Solution:</strong> {study.solution}</p>
                                <p><strong>Results:</strong> {study.results}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}} /></div>
                    <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}} /></div>
                    <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /></div>
                    <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}} /></div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About