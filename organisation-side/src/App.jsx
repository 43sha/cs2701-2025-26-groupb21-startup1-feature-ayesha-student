  import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
  import Sidebar from "./components/Sidebar";
  import Dashboard from "./pages/Dashboard";
  import Opportunities from "./pages/Opportunities";
  import FundTracker from "./pages/FundTracker";
  import "./App.css";

  function App() {
    return (
      <Router>
        <div className="app-container">
          <Sidebar />

          {/* Linking the pages to the Sidebar button */}
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/opportunities" element={<Opportunities />} />
              <Route path="/fund-tracker" element={<FundTracker />} />
            </Routes>
          </div>
        </div>
      </Router>
    );
  }

  export default App;
  