import React, { useState } from "react";
//importing the link to redirect the user to a different page
import { Link } from "react-router-dom";
import OpportunitySearchBar from "../components/OpportunitySearchBar";

const MyPostsPage = () => {
  //hardcoded posts until backend gets developed
  const [posts] = useState([
    {
      id: 1,
      title: "Seeking Seed Funding for Innovative Accessibility App",
      date: "2025-11-20",
      status: "Active",
      views: 45,
    },
    {
      id: 2,
      title: "Team of 3 Looking for Mentorship on IoT Project",
      date: "2025-11-15",
      status: "Inactive",
      views: 12,
    },

    {
      id: 3,
      title: "Prototype Ready: Investment Needed for Manufacturing",
      date: "2025-11-25",
      status: "Active",
      views: 187,
    },
    {
      id: 4,
      title: "Market Research Report Published—Looking for Partners",
      date: "2025-10-01",
      status: "Draft",
      views: 2,
    },
    {
      id: 5,
      title: "I want a robot that I can code to do homework",
      date: "2025-11-05",
      status: "Active",
      views: 187,
    },
    {
      id: 6,
      title: "3D printer models",
      date: "2025-07-01",
      status: "Draft",
      views: 2,
    },
  ]);

  return (
    <div className="px-6 py-4 md:px-10 md:py-4">
      <div className="mt-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-700 text-center ">
          My Posts ({posts.length})
        </h2>
        <div className="my-posts-page-container">
          <OpportunitySearchBar />
        </div>
        <p>You have 6 active posts.</p>
        <div className="space-y-4 max-w-4xl mx-auto cursor-pointer ">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-5 border border-gray-200 rounded-lg shadow-sm flex justify-between items-center transition hover:shadow-md transition duration-200 hover:scale-105"
            >
              {/* Post Details */}
              <div>
                <h3 className="text-2xl font-bold text-indigo-900 cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Created: {post.date} | Views: {post.views}
                </p>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center space-x-4">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    post.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {post.status}
                </span>
                <button className="text-sm text-purple-600 hover:text-purple-800 font-medium">
                  View/Edit
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/create-post"
            // the styling for the create post button
            className="flex items-center justify-center 
               px-6 py-3 space-x-2 
               bg-indigo-600 hover:bg-indigo-700 
               text-white font-semibold 
               rounded-full shadow-md 
               transition duration-300 hover:scale-105"
          >
            {/* The Plus Icon */}
            <span className="text-xl font-bold ">+</span>
            <span>Create Post</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyPostsPage;
