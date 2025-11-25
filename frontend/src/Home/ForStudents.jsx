import React from 'react';
import '../App.css';
import BridgeIcon from '../components/BridgeIcon';
import PuzzlesImagePath from '../assets/puzzles.png';

const ForStudents = () => {
		 return (
            <>
              <h1 className="heading1 text-gradient">
                For Students
              </h1>
        
              
        
              <div className="section1 grid">
                <div className="section1__left">
                  <div className="section1--colorBox colorBox">
                    Have a project idea but no funds?<br />
                    <br />
                    GRANTFINDER helps link students directly to sponsors by allowing students:<br />
                    <br />
                    <ul>- to market their idea for diffrent sponsors to see.</ul>
                    <ul>- to apply to funding opportunities that sponsors have put up.</ul>
                    <ul>- to recieve reviews from spsonors even if projects have not been chosen.</ul>
                    <ul>- to rate their experience with sponsors.</ul>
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

export default ForStudents;
