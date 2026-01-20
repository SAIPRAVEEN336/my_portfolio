import React from 'react'
import './Services.css'
import Services_Data from '../../assets/services_data'

const Services = () => {
  return (
    <div id="services" className='services fade-in'>
        <div className="services-title">
            <h1>My Projects</h1>
        </div>
        <div className="services-container">
            {Services_Data.map((service, index) => {
                return <div key={index} className="services-format">
                    {index === 0 ? (
                        <a href="http://localhost:3000" target="_blank" rel="noopener noreferrer">
                            <img src={service.s_icon} alt={service.s_name} />
                        </a>
                    ) : (
                        <img src={service.s_icon} alt={service.s_name} />
                    )}
                    <h3>{service.s_no}</h3>
                    <h2>{service.s_name}</h2>
                    <p>{service.s_desc}</p>
                </div>
            })}
        </div>
    </div>
  )
}

export default Services