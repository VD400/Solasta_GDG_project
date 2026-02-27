import React from 'react';
import './header.css';
import logo from '../assets/logo_medimitra.svg';
import Navbar from './Navbar.jsx';

const Header = () => {
  return (
    <div className='header'>
        <img src={logo} alt='MediMitra' className='logo'></img>
        <Navbar/>
    </div>
    
  )
}

export default Header;
