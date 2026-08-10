import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import menu from '../../assets/menu-icon.png'
import { Link } from 'react-scroll';


const Navbar = () => {

  const [sticky, setSticky] = useState(false);

  useEffect(()=>{
    window.addEventListener('scroll', ()=>{
      window.scrollY > 550 ? setSticky(true) : setSticky(false)
    })
  },[]);

  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleMenu = ()=>{
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
  }

  return (
    <nav className={`nav-container ${sticky? 'dark-nav':''}`}>
      <img src={logo} alt="" />
      <ul className={mobileMenu?'':'hide-mobile-menu'}>
        <li> <Link to='Hero' smooth={true} offset={0} duration={500}>Home</Link> </li>
        <li> <Link to='programs' smooth={true} offset={-215} duration={500}>Programs</Link></li>
        <li> <Link to='about' smooth={true} offset={-100} duration={500}>About us</Link></li>
        <li> <Link to='campus' smooth={true} offset={-260} duration={500}>Campus</Link></li>
        <li> <Link to='testimonials' smooth={true} offset={-200} duration={500}>Testimonials</Link></li>
        <li> <Link to='contact' smooth={true} offset={-180} duration={500} className='btn-nav'>Contact us</Link></li>
      </ul>
      <img src={menu}alt="" className='menu-icon' onClick={toggleMenu} />
    </nav>
  )
}

export default Navbar
