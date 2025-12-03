import React from "react";
//i added this line becuase i need to update my imports to use Link
import { Link, useLocation } from "react-router-dom";
import LogoImage from "../assets/logo.png";
// Import the Link component

const SettingsIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.44a2 2 0 0 1-1.2 1.83l-.53.27a2 2 0 0 0-1 1.76v.88a2 2 0 0 0 1 1.76l.53.27a2 2 0 0 1 1.2 1.83v.44a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.44a2 2 0 0 1 1.2-1.83l.53-.27a2 2 0 0 0 1-1.76v-.88a2 2 0 0 0-1-1.76l-.53-.27a2 2 0 0 1-1.2-1.83V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
// Array of navigation items that contain the differnt page tab names
const navItems = [
  //changed the hardcoding of links to use the to property instead so that it works with react router which means the page wont refresh when you click a link
  { name: "student dashboard", to: "/dashboard" },
  { name: "opportunities", to: "/opportunities" },
  { name: "my posts", to: "/myposts" },
  { name: "messages", to: "/messages" },
  { name: "progress", to: "/progress" },
  { name: "about us", to: "/aboutus" },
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
        {/*logo and title these will also link back to the student dashboard*/}

        <Link to="/dashboard">
          <div className="flex items-center space-x-2 mb-8 p-2 cursor-pointer">
            <img
              src={LogoImage}
              alt="App Logo"
              className="h-16 w-auto rounded-md"
            />

            <h1 className="text-2xl font-extrabold text-white tracking-wider">
              Fund Finder
            </h1>
          </div>
        </Link>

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
                                ? "bg-blue-600 shadow-lg text-white "
                                : //when you hover over the other links they change color
                                  "bg[#062245] hover:bg-blue-900 text-white "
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
      <Link
        to="/settings"
        className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
      >
        <SettingsIcon className="w-6 h-6" />
        <span className="text-lg">Settings</span>
      </Link>
    </div>
  );
};

export default Sidebar;
