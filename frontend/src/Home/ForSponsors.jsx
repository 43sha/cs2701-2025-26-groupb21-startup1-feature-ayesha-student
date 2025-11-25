import React from 'react';
import '../App.css';
import BridgeIcon from '../components/BridgeIcon';
import PuzzlesImagePath from '../assets/puzzles.png';

const ForSponsors = () => {
	  return (
    <>
      <h1 className="heading1 text-gradient">
        For Sponsors
      </h1>

      

      <div className="section1 grid">
        <div className="section1__left">
          <div className="section1--colorBox colorBox">
            Looking for new talents and research to drive rapid innovation?<br />
            <br />
            GRANTFINDER allows you to view diffrent project ideas from students by:<br />
            <br />
            <ul>- allowing you to view and filter through student innovation</ul>
            <ul>- allowing students to directly apply under your post.</ul>
            <ul>- allowing you to post hring positions for testers.</ul>
            <br />

          </div>
        </div>

        <div className="section1--image">
         <img src={PuzzlesImagePath} alt="Puzzles icon" className="responsive-image" />
        </div>
      </div>
    </>
  );
};


export default ForSponsors;
