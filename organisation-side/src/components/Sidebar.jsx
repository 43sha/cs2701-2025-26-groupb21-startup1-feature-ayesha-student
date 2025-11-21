import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">Fund Finder</h2>

      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#">Opportunities</a>
        <a href="#">Fund Tracker</a>
        <a href="#">Messages</a>
        <a href="#">Settings</a>
      </nav>
    </div>
  );
}

export default Sidebar;
