import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Fund Finder</h2>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/opportunities">Opportunities</Link>
        <a href="#">Fund Tracker</a>
        <a href="#">Messages</a>
        <a href="#">Settings</a>
      </nav>
    </div>
  );
}

export default Sidebar;
