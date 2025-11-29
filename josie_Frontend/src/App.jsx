// src/App.jsx

import React from 'react';
import { useLocation, BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/Home/HomePage';
import RegistrationPage from './pages/Login&Registration/Registration';
import LoginPage from './pages/Login&Registration/Login';
import ForSponsors from './pages/Home/ForSponsors';
import ForStudents from './pages/Home/ForStudents';
import Navbar from './components/Navbar';
import Opportunities from '../../organisation-side/src/pages/Opportunities';
import MessagesPage from './pages/Messages/Messages';
/**IMPORT UR DASHBOARDS HERE */


const AppContent = () =>  {
  const location = useLocation();

    const noNavBar = ['/Messages']

    /**Checks if current location is in the noNavBar */

    const isExcluded = noNavBar.includes(location.pathname);

    const showNavBar = !isExcluded;

    return (
      <>
      {showNavBar && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Registration" element={<RegistrationPage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/ForSponsors" element={<ForSponsors />} />
        <Route path="/ForStudents" element={<ForStudents />} />
        <Route path="/Messages" element={<MessagesPage />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/Opportunities" element={<Opportunities />} /> 


        {/* DASHBOARD ROUTES NEED TO BE DEFINED HERE- HOMEPAGE PLACEHOLDER FOR NOW*/}
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/HomePage" element={<HomePage />} />
        
       
      </Routes>
      </>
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