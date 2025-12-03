import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

//importing pages here
import DashboardPage from "./pages/DashboardPage.jsx";
import OpportunitiesPage from "./pages/OpportunitiesPage.jsx";
import CreatePostPage from "./pages/CreatePostPage.jsx";
import MyPostsPage from "./pages/MyPostsPage.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";



//importing components here
import Sidebar from "./components/sidebar.jsx";

const App = () => {
  // Tracks which section is currently active for the sidebar styling
  //highlights the active link in the Sidebar component
  const [currentSection, setCurrentSection] = useState("dashboard");

  //This function updates the state when a link is clicked.
  const handleNavigate = (sectionId) => {
    setCurrentSection(sectionId);
    // In a real app, this function would just update the URL/state.
    // The <Link> component handles the actual route change.
  };

  // Logout function in the sidebar
  const handleLogout = () => {
    console.log("User logged out");
    // Implement sign-out logic here
  };

  return (
    // We wrap the entire application in the Router component
    <Router>
      <div className="flex w-full font-sans bg-white-500 align-CENTER">
        {/* side bar is put into to app.jsx so it renders*/}
        <Sidebar
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          currentSection={currentSection}
        />

        {/* Main Content Area - Takes up the rest of the space but right now this shows upp on all pages and i dont want it to, i just changed the padding as well*/}
        <div className="flex-1">
          {/* The Routes determine which page component to display as shown in week 9 lab*/}
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/myposts" element={<MyPostsPage />} />
            <Route path="/create-post" element={<CreatePostPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
           <Route path="/aboutus" element={<AboutUsPage />} />
            {/* if the route is not found*/}
            <Route
              path="*"
              element={
                <div className="text-center p-12 bg-red-100 rounded-lg">
                  <h3 className="text-xl text-red-700">Page Not Found</h3>
                </div>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
