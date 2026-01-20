import React from 'react'
import './MyWork.css'
import mywork_data from '../../assets/mywork_data'

const MyWork = () => {
  return (
    <div id="portfolio" className='mywork fade-in'>
        <div className="mywork-title">
            <h1>My latest work</h1>
        </div>
        <div className="mywork-container">
            {mywork_data.map((work, index) => {
                return index === 0 ? (
                    <a key={index} href="https://foreverbuy.in" target="_blank" rel="noopener noreferrer" className="mywork-item">
                        <img src={work.w_img} alt={work.w_name} />
                        <div className="mywork-overlay">
                            <h3>{work.w_name}</h3>
                            <p>Click to view project</p>
                        </div>
                    </a>
                ) : index === 1 ? (
                    <a key={index} href="https://quickshow.vercel.app" target="_blank" rel="noopener noreferrer" className="mywork-item">
                        <img src={work.w_img} alt={work.w_name} />
                        <div className="mywork-overlay">
                            <h3>{work.w_name}</h3>
                            <p>Click to view project</p>
                        </div>
                    </a>
                ) : (
                    <div key={index} className="mywork-item">
                        <img src={work.w_img} alt={work.w_name} />
                        <div className="mywork-overlay">
                            <h3>{work.w_name}</h3>
                            <p>Click to view project</p>
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default MyWork