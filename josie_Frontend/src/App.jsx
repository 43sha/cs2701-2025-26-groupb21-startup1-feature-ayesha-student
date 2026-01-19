// src/App.jsx

import React from 'react';
import { useLocation, BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/Home/HomePage';
import RegistrationPage from './pages/Login&Registration/Registration';
import LoginPage from './pages/Login&Registration/Login';
import ForSponsors from './pages/Home/ForSponsors';
import ForStudents from './pages/Home/ForStudents';
import MessagesPage from './pages/Messages/Messages';
import Navbar from './components/Visitor/Navbar';
import Sidebar from './components/Organisation/Sidebar';
import Dashboard from "./pages/Organisation/Dashboard";
import Opportunities from "./pages/Organisation/Opportunities";
import FundTracker from "./pages/Organisation/FundTracker";
import Settings from "./pages/Organisation/Settings";

import StudentUnified from './pages/Student/StudentUnified.jsx';
//import StudentDashboard from "./pages/Student/DashboardPage";
//import StudentMyPosts from "./pages/Student/MyPostsPage";
//import StudentMessages from "./pages/Messages/Messages";
//import StudentOpportunities from "./pages/Student/OpportunitiesPage";
//import StudentProgress from "./pages/Student/ProgressPage";
//import StudentSettings from "./pages/Student/SettingsPage";
//import StudentAboutUs from "./pages/Student/AboutUsPage";
//import StudentCreatePost from "./pages/Student/CreatePostPage";
import StudentSidebar from './components/Student/Sidebar';

import AdminUnified from './pages/Admin/AdminUnified.jsx';
//import AdminDashboard from "./components/Admin/Dashboard.jsx";
//import AdminReports from "./components/Admin/Reports.jsx"; 
//import AdminAnalytics from "./components/Admin/Analytics.jsx";
//import AdminSettings from "./components/Admin/Settings.jsx";
import AdminSidebar from './components/Admin/Sidebar.jsx';

import './App.css';

const AppContent = () =>  {
  const location = useLocation();
  const studentPaths = [
        '/StudentDashboard',
        '/student/myposts',
        '/studentopportunities',
        '/studentprogress',
        '/studentsettings',
        '/studentaboutus',
        '/studentcreatepost'
    ];

  // const sponsorPaths = [
  //       '/Dashboard', 
  //       '/opportunities', 
  //       '/fund-tracker', 
  //       '/settings',
  // ]

  const adminPaths = [
        '/AdminDashboard',
        '/admin/reports',
        '/admin/analytics',
        '/admin/settings'
 ];

  const hideNavBarPaths = ['/Messages', '/Dashboard', '/opportunities', '/fund-tracker', '/settings', 
    '/StudentDashboard', '/student/myposts', '/studentopportunities', '/studentprogress', '/studentsettings', '/studentaboutus', '/studentcreatepost',
    '/AdminDashboard', '/admin/reports', '/admin/analytics', '/admin/settings'];
  
    const showNavBar = !hideNavBarPaths.includes(location.pathname);

    /**Checks if current location is in the noNavBar */

    const orgSidebarPaths = ['/Dashboard', '/opportunities', '/fund-tracker', '/settings'];
    
    const showOrgSidebar = orgSidebarPaths.includes(location.pathname);
    const showStudentSidebar = studentPaths.includes(location.pathname);
    const showAdminSidebar = adminPaths.includes(location.pathname);

    let showSidebar = showOrgSidebar || showStudentSidebar || showAdminSidebar;

    return (
      <div className={showSidebar ? "app-container" : ""}>
        <div className={showSidebar ? "app-container" : ""}>
            {showNavBar && <Navbar />}

            {/* Conditionally render the correct sidebar */}
            {showOrgSidebar && <Sidebar />}
            {showStudentSidebar && <StudentSidebar />}
            {showAdminSidebar && <AdminSidebar />}
        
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

            {/* Student side Dashboard Routes */}
            {/* <Route path="/StudentDashboard" element={<StudentDashboard />} />
            <Route path="/Messages" element={<StudentMessages />} />
            <Route path="/student/myposts" element={<StudentMyPosts />} />
            <Route path="/student/opportunities" element={<StudentOpportunities />} />
            <Route path="/student/progress" element={<StudentProgress />} />
            <Route path="/student/settings" element={<StudentSettings />} />
            <Route path="/student/aboutus" element={<StudentAboutUs />} />
            <Route path="/student/createpost" element={<StudentCreatePost />} /> */}
            <Route path="/Student/*" element={<StudentUnified />} /> 

            {/* Admin side Dashboard Routes */}
            <Route path="/AdminDashboard" element={<AdminUnified />} />
          </Routes>
        </div>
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