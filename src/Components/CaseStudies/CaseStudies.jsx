import React from 'react'
import './CaseStudies.css'
import case_studies_data from './case_studies_data'

const CaseStudies = () => {
  return (
    <div id="case-studies" className='casestudies fade-in'>
        <div className="casestudies-title">
            <h1>Case Studies</h1>
        </div>
        <div className="casestudies-container">
            {case_studies_data.map((study, index) => (
                <div key={index} className="casestudies-item" role="article" aria-labelledby={`study-title-${index}`}>
                    <h3 id={`study-title-${index}`}>{study.title}</h3>
                    <p><strong>Category:</strong> {study.category}</p>
                    <p><strong>Problem:</strong> {study.problem}</p>
                    <p><strong>Solution:</strong> {study.solution}</p>
                    <p><strong>Results:</strong> {study.results}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default CaseStudies