import React from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: "John Doe",
      role: "CEO, TechCorp",
      content: "Working with this developer was exceptional. The attention to detail and technical expertise delivered outstanding results.",
      rating: 5
    },
    {
      name: "Jane Smith",
      role: "Product Manager, InnovateLabs",
      content: "Professional, reliable, and highly skilled. The project was completed on time with excellent quality.",
      rating: 5
    },
    {
      name: "Mike Johnson",
      role: "Founder, StartupXYZ",
      content: "Transformed our vision into reality. The user experience and design exceeded our expectations.",
      rating: 5
    }
  ]

  return (
    <div id="testimonials" className='testimonials fade-in'>
        <div className="testimonials-title">
            <h1>What Clients Say</h1>
        </div>
        <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card">
                    <div className="testimonial-rating">
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <span key={i} className="star">★</span>
                        ))}
                    </div>
                    <p className="testimonial-content">"{testimonial.content}"</p>
                    <div className="testimonial-author">
                        <h4>{testimonial.name}</h4>
                        <p>{testimonial.role}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonials