import React, { useState } from 'react'
//importing the link to redirect the user to a different page
import{ Link } from 'react-router-dom'

const MyPostsPage = () => {
  return (

    

    <div className="p-6 md:p-10">
      
      {/*<h1 className="text-2xl font-semibold text-green-700 mb-4 text-center">My Submitted Posts</h1>
      <p className="text-green-800 text-center">List of posts created by the current user.</p>*/}

    <div className="flex justify-center mb-6 mt-8 ">
      {/*changed from button to link so that i can redirect the user to a different page onclick*/}
    <Link to="/create-post"
        // the styling for the create post button
        className="flex flex-col items-center justify-center w-64 h-64 bg-orange-400 hover:bg-orange-700 text-blue-950 font-bold rounded-lg shadow-md transition duration-300 hover:scale-105 hover:shadow-lg border-4 border-black"
    >
        {/* The Plus Icon */}
        <span className="text-8xl font-bold">+</span> 
        <span>Create Post</span>

        
    </Link>
 </div>
 </div>

    
  );
};

export default MyPostsPage;