import React from 'react'

const Home = () => {
  return (
    <div className='hero'>
      <h1 className="hero-title">Understand. Ask. Improve.
      All Your Health Answers in One Place</h1>
      <p className="hero-description">Medimitra is an intelligent health platform that helps you decode
         medical reports, chat about symptoms, explore treatments, and 
         receive personalized nutrition insights — securely and instantly.</p>
         <div className='hero-buttons'>
          <Link to='/login' className='primary-btn'>Get Started</Link>
         </div>
    </div>
  )
}

export default Home;
