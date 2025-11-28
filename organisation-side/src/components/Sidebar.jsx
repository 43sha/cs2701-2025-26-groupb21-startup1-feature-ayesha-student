import "./Sidebar.css";
import { NavLink } from "react-router-dom";
// 🟢 1. Import your logo file
import logoImage from "../assets/Logo.jpeg";

function Sidebar() {
  return (
    <div className="sidebar">
      
      {/* ---- Logo section ---- */}
      <div className="logo">
        <img src={logoImage} alt="Logo" className="logo-image" />
        <span className="logo-text">Fund Finder</span>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className="nav-item">Home</NavLink>
        <NavLink to="/opportunities" className="nav-item">Opportunities</NavLink>
        <NavLink to="/fund-tracker" className="nav-item">Fund Tracker</NavLink>
        <NavLink to="/messages" className="nav-item">Messages</NavLink>
        <NavLink to="/settings" className="nav-item">Settings</NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
