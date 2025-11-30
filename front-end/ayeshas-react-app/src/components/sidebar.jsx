//this is the code for the sidebar component
//the browswer should not refresh when you click on the links in the sidebar, so now the webapp is a single page application

import React from "react";
//i added this line becuase i need to update my imports to use Link
import { Link, useLocation } from "react-router-dom";
import LogoImage from "../assets/logo.png";
// Array of navigation items that contain the differnt page tab names
const navItems = [
  //changed the hardcoding of links to use the to property instead so that it works with react router which means the page wont refresh when you click a link
  { name: "student dashboard", to: "/dashboard" },
  { name: "opportunities", to: "/opportunities" },
  { name: "my posts", to: "/myposts" },
  { name: "messages", to: "/messages" },
  { name: "progress", to: "/progress" },
];

const Sidebar = () => {
  //creating a hook to get the current location
  const location = useLocation();
  const currentPath = location.pathname;

  return (


    
    //this is the color of the background gradient
    <div
      className="w-72 h-screen flex flex-col justify-between 
                    bg-[#062245] 
                    text-white
                     p-6 shadow-2xl sticky top-0"
    >
      <div>
        {/* Logo and title*/}
        <div className="flex items-center space-x-2 mb-8 p-2">
          <img 
          src={LogoImage} 
    alt="App Logo"
    className="h-16 w-auto rounded-md" // Adjust size for better alignment
  />
          <div className="https://share.google/images/MBAwafbAHFEkKl7Yc"></div>
          
          <h1 className="text-2xl font-extrabold text-white tracking-wider">Fund Finder</h1>
        </div>


        {/* Navigation Links */}
        <nav className="space-y-3">
          {navItems.map((item) => {
            const isActive =
              currentPath.includes(item.to) ||
              (item.to === "/dashboard" && currentPath === "/");

            return (
              <Link
                key={item.name}
                to={item.to} // Use the 'to' property for routing
                className={`flex items-center p-3 rounded-md font-medium capitalize
                            transition-colors duration-200 //smooth transition 
                            ${
                              isActive
                                ? " shadow-lg text-white "
                                : //when you hover over the other links they change color
                                  " hover:bg-blue-900 text-White "
                            }`}
              >
                {/*mr sets the margin to the right of the icon*/}

                <span className="mr-3">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Settings Gear */}
      <div className="pb-4">
        <button className="text-red hover:text-blue-400 transition-colors">
          {/* Gear icon, emoji taken from keyboard but will be replaced with an image*/}

          <span className="text-3xl">⚙️</span>
        </button>
      </div>

    </div>

    
  );
};

export default Sidebar;
