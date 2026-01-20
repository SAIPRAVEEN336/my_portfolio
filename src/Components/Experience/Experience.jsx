import React, { useState } from 'react'
import './Experience.css'
import vois_image from '../../assets/vois.jpg.png'

const Experience = () => {
  const [voisVisible, setVoisVisible] = useState(false);

  const experiences = [
    {
      year: "Sep 2024 — Present",
      role: "AI & Cloud Technology Intern",
      company: "IBM",
      description:
        "Gained hands-on experience in enterprise-level software systems, cloud technologies, and collaborative problem-solving within a professional IT environment."
    },
    {
      year: "Sep 2024 — Oct 2024",
      role: "Data Analysis with LLMs Intern",
      company: "VOIS (AICTE Program)",
      description:
        "Designed LLM-powered conversational data analysis systems, integrating natural language queries with structured datasets and optimizing prompts for insight generation."
    },
    {
      year: "Oct 2024 — Dec 2024",
      role: "Software Development Engineer Intern",
      company: "Bluestock™",
      description:
        "Worked on software development tasks in a remote environment, strengthening problem-solving skills and real-world development workflows."
    },
    {
      year: "Nov 2024 — Dec 2024",
      role: "Data Science Intern",
      company: "Shamgar Software Solutions",
      description:
        "Completed foundational and advanced training in data science, focusing on analytics, model understanding, and real-world data-driven problem solving."
    },
    {
      year: "Jan 2023 — Jul 2024",
      role: "Student / Development Intern",
      company: "Self-Initiated Projects",
      description:
        "Built responsive web applications using HTML, CSS, and JavaScript; collaborated on academic and team projects using Git and GitHub while learning UI/UX fundamentals."
    }
  ]

  return (
    <section id="experience" className="experience fade-in">
      <div className="experience-title">
        <h1>Experience</h1>
        <p>Internships & practical learning journey</p>
      </div>

      <div className="experience-container">
        {experiences.map((exp, index) => (
          <div key={index} className={`experience-item ${exp.company === "VOIS (AICTE Program)" ? 'clickable' : ''}`} onClick={exp.company === "VOIS (AICTE Program)" ? () => setVoisVisible(!voisVisible) : undefined}>
            <span className="experience-year">{exp.year}</span>

            <div className="experience-content">
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
      {voisVisible && (
        <div className="vois-images">
          <img src={vois_image} alt="VOIS Experience" />
        </div>
      )}
    </section>
  )
}

export default Experience
