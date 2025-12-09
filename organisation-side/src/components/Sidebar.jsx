import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import logoImage from "../assets/Logo.png";

function Sidebar() {
  return (
    <div className="sidebar">
      
      {/* ---- Logo section ---- */}
      <div className="logo">
        <img src={logoImage} alt="Logo" className="logo-image" />
        <div className="logo-text text-gradient">FundFinders</div>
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
