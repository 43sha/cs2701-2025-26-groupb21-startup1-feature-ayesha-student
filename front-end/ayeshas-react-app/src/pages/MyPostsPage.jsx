import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./MyPostsPage.css";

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
    <div className="myposts-container">
      <div className="myposts-content">
        <h2 className="myposts-header">
          My Posts ({posts.length})
        </h2>

        <p className="active-posts-text">You have 6 active posts.</p>
        
        <div className="posts-list">
          {posts.map((post) => (
            <div
              key={post.id}
              className="post-card"
            >
              {/* Post Details */}
              <div>
                <h3 className="post-title">
                  {post.title}
                </h3>
                <p className="post-meta">
                  Created: {post.date} | Views: {post.views}
                </p>
              </div>

              {/* Status and Actions */}
              <div className="post-actions">
                <span
                  className={`post-status ${
                    post.status === "Active"
                      ? "post-status-active"
                      : "post-status-inactive"
                  }`}
                >
                  {post.status}
                </span>
                <button className="view-edit-btn">
                  View/Edit
                </button>
              </div>
            </div>
          ))}

          <Link
            to="/create-post"
            className="create-post-btn"
          >
            {/* The Plus Icon */}
            <span className="plus-icon">+</span>
            <span>Create Post</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyPostsPage;