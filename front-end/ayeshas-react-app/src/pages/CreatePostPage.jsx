import React from 'react';

const CreatePostPage = () => {
  return (
    
    <div className="p-6">
      <h2 className="text-3xl font-extrabold text-blue-700 mb-6 border-b pb-2">
        Create a New Post
      </h2>
      
      <form className="space-y-6">
        {/* Title Input */}
        <div>
          <label htmlFor="post-title" className="block text-sm font-medium text-gray-700 mb-1">
            Post Title
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="A descriptive title for your post"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>

        {/* Content Textarea */}
        <div>
          <label htmlFor="post-content" className="block text-sm font-medium text-gray-700 mb-1">
            Content
          </label>
          <textarea
            id="post-content"
            rows="6"
            placeholder="Write the full content of your post here..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-y transition duration-150"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
        >
          Publish Post
        </button>
      </form>
    </div>
  );
};

export default CreatePostPage;