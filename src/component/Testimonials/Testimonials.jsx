import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

  const slider = useRef();
  let tx= useRef(0);

const slideForword = ()=> {
  if (tx.current > -50){
      tx.current -=25;
  }
  slider.current.style.transform=`translateX(${tx.current}%)`;

}
const slideBackword = ()=> {
  if (tx.current < 0){
      tx.current +=25
  }
  slider.current.style.transform=`translateX(${tx.current}%)`;

}

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForword}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackword}/>
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Amelia Rose</h3>
                  <span>Edusity, USA</span>
                </div>
              </div>
            <p>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made.The supportive coimunity, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.and skills to take the next step toward achieving my career goals.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edusity, USA</span>
                </div>
              </div>
            <p>Studying at Edusity has been an incredibly rewarding experience. The inspiring faculty, vibrant campus life, and modern learning environment have helped me grow academically and personally while preparing me confidently for my future career.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="" />
                <div>
                  <h3>Olivia Grace</h3>
                  <span>Edusity, USA</span>
                </div>
              </div>
            <p>My experience at Edusity has been truly inspiring. The dedicated professors, engaging learning environment, and excellent facilities have provided me with valuable knowledge, confidence, and skills to take the next step toward achieving my career goals.</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="" />
                <div>
                  <h3>Ethan Alexander</h3>
                  <span>Edusity, USA</span>
                </div>
              </div>
            <p>Edusity has given me an excellent learning experience. The knowledgeable faculty, welcoming community, and well-equipped campus have encouraged me to explore my potential, strengthen my skills, and build a strong foundation for my future. helps to achieving my career goals.</p>
            </div>
          </li>
        </ul>
        
      </div>
    </div>
  )
}

export default Testimonials
