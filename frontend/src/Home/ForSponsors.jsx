import React from 'react';
import '../App.css';
import BridgeIcon from '../components/BridgeIcon';
import SponsorsImagePath from '../assets/Sponsors.png';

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
            FUNDFINDERS allows you to view different project ideas from students by:<br />
            <br />
            <ul>- allowing you to view and filter through student innovation.</ul>
            <ul>- allowing students to directly apply under your post.</ul>
            <ul>- allowing you to post hiring positions for testers.</ul>
            <br />
            Join FUNDFINDERS today and support ideas that align with your organisation's mission, building relationships with emerging talent and future industry leaders.

          </div>
        </div>

        <div className="section1--image">
         <img src={SponsorsImagePath} alt="Puzzles icon" className="responsive-image" />
        </div>
      </div>
    </>
  );
};


export default ForSponsors;
