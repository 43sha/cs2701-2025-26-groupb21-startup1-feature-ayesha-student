import React from 'react';

const MyPostsPage = () => {
  return (
    <div className="p-6 bg-green-50 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold text-green-700 mb-4">My Submitted Posts</h2>
      <p className="text-green-800">List of posts created by the current user.</p>
    </div>
  );
};

export default MyPostsPage;