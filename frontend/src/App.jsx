// src/App.jsx

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './Home/HomePage';
import RegistrationPage from './Home/Registration';
import LoginPage from './Home/Login';
import ForSponsors from './Home/ForSponsors'; 
import ForStudents from './Home/ForStudents'; 
import Navbar from './components/Navbar';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Registration" element={<RegistrationPage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/ForSponsors" element={<ForSponsors />} />
        <Route path="/ForStudents" element={<ForStudents />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;