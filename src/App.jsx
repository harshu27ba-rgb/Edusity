import React, { useState } from 'react'
import Navbar from './component/Navbar/Navbar'
import Hero from './component/Hero/Hero'
import Programs from './component/programs/programs'
import Title from './component/title/title'
import About from './component/About/About'
import Campus from './component/Campus/Campus'
import Testimonials from './component/Testimonials/Testimonials'
import Contact from './component/Contact/Contact'
import Footer from './component/Footer/Footer'
import VideoPlayer from './component/VideoPlayer/VideoPlayer'


const App = () => {

  const[playState, setPlayState] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
     
      <div className="container">
        <Title subTitle='Our Program' Title='What we Offer'/>
        <Programs />
    
        <About setPlayState={setPlayState}/>
        <Title subTitle='GALLERY' Title='Campus Photos'/>
        <Campus />
        <Title subTitle='TESTIMONIALS' Title='What Student Says'/>
        <Testimonials />
        <Title subTitle='CONTACT US' Title='Get In Touch'/>
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  )
}

export default App
 