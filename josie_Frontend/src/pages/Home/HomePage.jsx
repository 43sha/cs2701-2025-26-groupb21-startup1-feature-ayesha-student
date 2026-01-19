
// src/components/HomePage.jsx

import React from 'react';
import "../../App.css";
import BridgeIcon from '../../components/Visitor/BridgeIcon';
import PuzzlesImagePath from '../../assets/puzzles.png';

import { Link } from 'react-router-dom';


const HomePage = () => {
  return (
    <>
      <h1 className="heading1 text-gradient">
        Connecting Students and Sponsors to fund Innovations
      </h1>

      <div className="section1 grid">
        <div className="section1__left">
          <div className="section1--colorBox colorBox">
           
            Our platform provides a bridges the gap between students and sponsors, allowing ground-breaking, compelling project proposals from the next generation of innovators.<br />
            <br />
            Students of any background or Sponsors, we have something in store for you.<br />
            <br />
            Join GRANTFINDER today and have your projects come to life for a future that fosters sustainable development with technology! <br />
            <br />

           
            <div className="bottom_controls">
              <Link to="/Registration" className="regBtn">Register</Link>
              <BridgeIcon /> 
              <Link to="/Login" className="loginBtn">Login</Link>
            </div>
          </div>
        </div>

        <div className="section1--image">
         <img src={PuzzlesImagePath} alt="Puzzles icon" className="responsive-image" />
        </div>
      </div>
    </>
  );
};

export default HomePage;
