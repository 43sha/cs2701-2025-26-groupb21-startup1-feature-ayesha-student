import React from 'react';
//Student Dashboard main page
const DashboardPage = () => {
  return (
    <div> 
      <h1 className="text-4xl font-extrabold text-gray-800 mb-8 border-b pb-3 align-center">
        Student Dashboard
      </h1>
    
      <div className="p-6"> {/*dummy data*/}
        <h2 className="text-4xl font-semibold text-gray-800 mb-4 aligh-centers">Dashboard Overview</h2>
        <p className="text-gray-600">This is the main dashboard content. Use the sidebar to navigate.</p>
      </div>
    </div>
  );
};

export default DashboardPage;
