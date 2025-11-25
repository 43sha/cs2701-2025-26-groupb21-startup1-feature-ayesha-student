import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you use React Router for navigation

const CreatePostCard = () => {
  return (
    // We'll use the same base styling as the PostCard for grid consistency,
    // but change the color and border.
    <Link to="/create-post" 
          className="bg-gray-100 border-2 border-dashed border-purple-500 rounded-lg shadow-md
                     p-6 h-full flex flex-col items-center justify-center text-center
                     transform transition-transform hover:scale-[1.03] duration-300 cursor-pointer">
      
      {/* Large Plus Icon */}
      <div className="text-8xl text-purple-700 mb-2">+</div>

      {/* Text */}
      <h3 className="text-xl font-semibold text-purple-700">
        create new post
      </h3>
    </Link>
  );
};

export default CreatePostCard;