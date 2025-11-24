import React from 'react';
import Sidebar from './components/Sidebar';
// You'll use React Router (e.g., react-router-dom) here later, 
// but for now, we'll just show one content area.
import ProgressPage from './pages/ProgressPage'; 

function App() {
  return (
    // Set min-h-screen to ensure the background covers the whole viewport height
    // and use 'flex' to align the sidebar and content horizontally.
    <div className="flex min-h-screen bg-gray-50">
      
      {/* The Sidebar has a fixed width (w-72) */}
      <Sidebar />
      
      {/* The Content Area takes up the remaining width (flex-1) */}
      <div className="flex-1 p-8">
        {/* Later, this will be <Routes> and <Route> from React Router */}
        <ProgressPage />
      </div>

    </div>
  );
}

export default App;