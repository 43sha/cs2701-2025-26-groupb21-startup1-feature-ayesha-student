import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar({ onNavigate, onLogout, currentSection }) {
 /*const menuItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard' },
    { id: 'opportunities', label: 'Opportunities', path: '/opportunities' },
    { id: 'myposts', label: 'My Posts', path: '/myposts' },
    { id: 'create-post', label: 'Create Post', path: '/create-post' },
    { id: 'progress', label: 'Progress', path: '/progress' },
    // Adding optional routes mentioned in App.jsx
    { id: 'sponsors', label: 'Sponsors', path: '/sponsors' },
    { id: 'analytics', label: 'Analytics', path: '/analytics' },
    { id: 'reports', label: 'Reports', path: '/reports' },
  ];*/

  return (
    //gives the gradient to the sidebar
    <div className="w-64 bg-gray-800 text-white flex flex-col p-4 shadow-2xl min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-blue-800">Student Portal</h1>
      <ul className="space-y-2 flex-grow">
        {menuItems.map(item => (
          <li key={item.id}>
            <Link
              to={item.path}
              onClick={() => onNavigate(item.id)}
              className={`block py-2 px-4 rounded-lg transition duration-150 ${
                currentSection === item.id 
                  ? 'bg-blue-700 text-white font-semibold shadow-md' 
                  : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      
      <div className="mt-8 pt-4 border-t border-gray-700">
        <button
          onClick={onLogout}
          className="w-full text-left py-2 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white transition duration-150 font-semibold shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;