import React from 'react';

const MyPostsPage = () => {
  return (
    <div id="create-post-form-section">
      
      {/*<h1 className="text-2xl font-semibold text-green-700 mb-4 text-center">My Submitted Posts</h1>
      <p className="text-green-800 text-center">List of posts created by the current user.</p>*/}

    <div className="flex justify-center mb-6 mt-8 ">
    <button
        // You will add the onClick function here in Step 3
        className="flex flex-col items-center justify-center w-64 h-64 bg-purple-200 hover:bg-indigo-400 text-blue-950 font-bold rounded-lg shadow-md transition duration-150 border-4 border-black"
    >
        {/* The Plus Icon */}
        <span className="text-8xl font-bold">+</span> 
        <span>Create Post</span>

        
    </button>
</div>
      
      
        </div>

    
  );
};

export default MyPostsPage;