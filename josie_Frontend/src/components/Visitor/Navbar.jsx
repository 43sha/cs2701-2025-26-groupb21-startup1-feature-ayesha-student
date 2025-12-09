// src/components/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import LogoImg from '../../assets/Logo.png';

const Navbar = () => {
 

  return (
    <nav>
      <div className="navbar">
        <div className="navbar__logo">
          <img src={LogoImg} alt="logo" className="navbar__logo--image" />
          <div className="navbar__logo--text text-gradient">FUNDFINDERS</div>
        </div>

        {/* This input controls the sidebar visibility via CSS :checked selector */}
        <input type="checkbox" id="sidebar-active" style={{display: 'none'}} /> 
        
        <label htmlFor="sidebar-active" className="openSidebar">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
          </svg>
        </label>

        <div className="links-container">
          <label htmlFor="sidebar-active" className="closeSidebar">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
            </svg>
          </label>

       <Link to="/">HOME</Link>
       <Link to="/ForStudents">FOR STUDENTS</Link>
       <Link to="/ForSponsors">FOR SPONSORS</Link>
       <Link to="/Opportunities">OPPORTUNITIES</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

