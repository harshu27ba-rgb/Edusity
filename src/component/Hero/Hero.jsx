import React from 'react'
import './Hero.css'
import darsk_arrow from '../../assets/dark-arrow.png';

const Hero = () => {
  return (
    <div className='Hero'>
      <div className="hero-text">
        <h1>We Ensure better education for a better world</h1>
        <h2>Join 1,25,000+ successful students who have transformed their lives with us.</h2>
        <p>our cutting edge curriculum is designed to empower students with the knowledge, skills, and experiances needed to excel in the dynamic field of education</p>
        <button className='btn'>Explore more <img src={darsk_arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
