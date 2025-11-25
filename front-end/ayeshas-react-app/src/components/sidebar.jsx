//this is the code for the sidebar component 
import React from 'react';
// Import the Link component

// Array of navigation items that contain the differnt page tab names
const navItems = [
  { name: 'student dashboard', icon: '🏠', active: false },
  { name: 'opportunities', icon: '💡', active: false },
  { name: 'my posts', icon: '📝', active: false },
  { name: 'messages', icon: '✉️', active: false },
  { name: 'saved', icon: '💾', active: false },
  { name: 'progress', icon: '📈', active: true }, // The active link example
];

const Sidebar = () => {
  return (
    <div className="w-72 h-screen flex flex-col justify-between 
                    bg-gradient-to-t from-black via-indigo-900 to-violet-600 
                    text-white p-6 shadow-2xl sticky top-0">

      {/* Top Section: Logo, Title, and Search */}
      <div>
        {/* Logo and Title */}
        <div className="flex items-center mb-6">
          <div className="https://share.google/images/MBAwafbAHFEkKl7Yc"></div>
          <h1 className="text-xl font-bold">Fund Finders</h1>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input 
            type="text" 
            placeholder="search" 
            className="w-full p-2 rounded-md bg-indigo-800/50 
                       border border-indigo-500 placeholder-white/80 focus:outline-none"
          />
        </div>

        {/* Navigation Links */}
        <nav className="space-y-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={`/${item.name.replace(/\s/g, '-')}`} // Simple placeholder link
              className={`flex items-center p-3 rounded-md font-medium capitalize 
                          transition-colors duration-200 
                          ${
                            item.active
                              ? 'bg-purple-600 shadow-lg' // Active style from mockup
                              : 'bg-indigo-700/50 hover:bg-indigo-600'
                          }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </a>
          ))}
        </nav>
      </div>

      {/* Bottom Section: Settings Gear */}
      <div className="pb-4">
        <button className="text-white hover:text-purple-400 transition-colors">
          {/* Gear icon using a common library (e.g., Heroicons, you'd install this) 
              For now, we'll use a simple unicode gear */}
          <span className="text-3xl">⚙️</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;