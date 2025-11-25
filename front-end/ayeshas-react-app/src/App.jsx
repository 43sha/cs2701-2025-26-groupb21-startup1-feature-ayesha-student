import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import all your page components with the correct .jsx extension
import DashboardPage from "./pages/DashboardPage.jsx";
import OpportunitiesPage from "./pages/OpportunitiesPage.jsx";
import CreatePostPage from "./pages/CreatePostPage.jsx";
import MyPostsPage from "./pages/MyPostsPage.jsx";
import ProgressPage from './pages/ProgressPage.jsx';

// Import the Sidebar component
import Sidebar from './components/Sidebar.jsx';

const App = () => {
  
  // 1. STATE: Tracks which section is currently active for the Sidebar styling
  // We use this to highlight the active link in the Sidebar component
  const [currentSection, setCurrentSection] = useState('dashboard');

  // 2. HANDLER: This function updates the state when a link is clicked.
  const handleNavigate = (sectionId) => {
    setCurrentSection(sectionId);
    // In a real app, this function would just update the URL/state.
    // The <Link> component handles the actual route change.
  };

  // 3. HANDLER: Logout function for the Sidebar
  const handleLogout = () => {
    console.log('User logged out');
    // Implement your actual sign-out logic here
  };
  
  return (
    // We wrap the entire application in the Router component
    <Router> 
        {/* Main Layout Container: Flexbox for side-by-side layout */}
        <div className="flex min-h-screen font-sans bg-gray-50">
          
          {/* 🌟 YOUR SIDEBAR IS RENDERED HERE 🌟 */}
          <Sidebar
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            currentSection={currentSection}
          />
          
          {/* Main Content Area - Takes up the rest of the space */}
          <div className="flex-1 p-6 md:p-10">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-8 border-b pb-3">
              Student Dashboard
            </h1>
            
            {/* The Routes determine which page component to display */}
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/opportunities" element={<OpportunitiesPage />} />
              <Route path="/myposts" element={<MyPostsPage />} />
              <Route path="/create-post" element={<CreatePostPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              
              {/* Optional: Add a 404/Not Found route */}
              <Route path="*" element={
                <div className="text-center p-12 bg-red-100 rounded-lg">
                  <h3 className="text-xl text-red-700">Page Not Found</h3>
                </div>
              } />
            </Routes>

          </div>
        </div>
    </Router>
  );
};

export default App;