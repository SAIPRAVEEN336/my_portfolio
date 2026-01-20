import React from 'react'
import './Skills.css'

const Skills = () => {
  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 90 },
    { name: "Node.js", level: 75 },
    { name: "Python", level: 70 },
    { name: "Git", level: 85 },
    { name: "UI/UX Design", level: 80 }
  ]

  return (
    <div id="skills" className='skills fade-in'>
        <div className="skills-title">
            <h1>My Skills</h1>
        </div>
        <div className="skills-container">
            {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                    <div className="skill-circle">
                        <svg className="skill-svg" viewBox="0 0 120 120">
                            <defs>
                                <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stop-color="#3498db" />
                                    <stop offset="100%" stop-color="#2980b9" />
                                </linearGradient>
                            </defs>
                            <circle
                                className="skill-bg"
                                cx="60"
                                cy="60"
                                r="50"
                            />
                            <circle
                                className="skill-fill"
                                cx="60"
                                cy="60"
                                r="50"
                                style={{
                                    stroke: `url(#gradient-${index})`,
                                    strokeDasharray: `${2 * Math.PI * 50}`,
                                    strokeDashoffset: `${2 * Math.PI * 50 * (1 - skill.level / 100)}`
                                }}
                            />
                        </svg>
                        <div className="skill-percentage">{skill.level}%</div>
                    </div>
                    <div className="skill-name">{skill.name}</div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Skills