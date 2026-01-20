import React from 'react'
import './Footer.css'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer fade-in'>
        <div className="footer-top">
            <div className="footer-top-left">
                <p>SaiPraveen</p>
            </div>
        </div>
        <hr />
        <div className="footer-bottom">
            <div className="footer-bottom-right">
                <p>Term of Services</p>
                <p>Privacy Policy</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer