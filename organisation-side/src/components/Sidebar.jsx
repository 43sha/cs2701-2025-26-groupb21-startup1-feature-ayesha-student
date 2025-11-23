  import "./Sidebar.css";
  import { NavLink } from "react-router-dom";

  function Sidebar() {
    return (
      <div className="sidebar">
        <h2 className="logo">Fund Finder</h2>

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
