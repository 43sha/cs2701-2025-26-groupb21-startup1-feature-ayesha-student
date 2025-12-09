// src/App.jsx

import React from 'react';
import { useLocation, BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/Home/HomePage';
import RegistrationPage from './pages/Login&Registration/Registration';
import LoginPage from './pages/Login&Registration/Login';
import ForSponsors from './pages/Home/ForSponsors';
import ForStudents from './pages/Home/ForStudents';
import MessagesPage from './pages/Messages/Messages';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from "./pages/Organisation/Dashboard";
import Opportunities from "./pages/Organisation/Opportunities";
import FundTracker from "./pages/Organisation/FundTracker";
import Settings from "./pages/Organisation/Settings";
import './App.css';

const AppContent = () =>  {
  const location = useLocation();
  const hideNavBarPaths = ['/Messages', '/Dashboard', '/opportunities', '/fund-tracker', '/settings'];
  const showNavBar = !hideNavBarPaths.includes(location.pathname);

    /**Checks if current location is in the noNavBar */

    const showSidebar = ['/Dashboard', '/opportunities', '/fund-tracker', '/settings'].includes(location.pathname);

    return (
      <div className={showSidebar ? "app-container" : ""}>
        {showNavBar && <Navbar />}
        {showSidebar && <Sidebar />}
        
        <div className={showSidebar ? "page-content" : ""}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/HomePage" element={<HomePage />} />
            <Route path="/Registration" element={<RegistrationPage />} />
            <Route path="/Login" element={<LoginPage />} />
            <Route path="/ForSponsors" element={<ForSponsors />} />
            <Route path="/ForStudents" element={<ForStudents />} />
            <Route path="/Messages" element={<MessagesPage />} />

            {/* Organisation side Dashboard Routes */}
            <Route path="/Dashboard" element={<Dashboard />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/fund-tracker" element={<FundTracker />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    );
  };
  
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;