import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePostPage = () => {
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [alertMessage, setAlertMessage] = useState(""); // stores the alert text

  //initialising hook to navigate the publish post button back to the myposts page
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handlePublish = (e) => {
    e.preventDefault();
    setAlertMessage("Your Post Has Been Uploaded!");

    setTimeout(() => {
      setAlertMessage("");
      navigate("/myposts");
    }, 10000); // 10 seconds
  };
  //handles save drafft and publish post button buttons appear on screen for 10seconds and then dissapear and user is redirected to myposts page or they can manually click the x button and then they are redirected
  const handleSaveDraft = (e) => {
    e.preventDefault();
    setAlertMessage("Your Post Has Been Saved as a Draft!");

    setTimeout(() => {
      setAlertMessage("");
      navigate("/myposts");
    }, 10000);
  };

  const handleThumbnailChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setThumbnailUrl(url);
      setThumbnailFile(file);
    }
  };

  return (
    <div className="p-6">
      {/*the alerts styling for when the user clicks save draft or publish post button*/}
      {alertMessage && (
        <div className="fixed top-4 right-4 bg-green-100 text-green-800 p-4 rounded shadow-lg flex items-center justify-between min-w-[250px]">
          <span>{alertMessage}</span>
          <button
            onClick={() => {
              setAlertMessage("");
              navigate("/myposts");
            }}
            className="ml-4 font-bold text-xl leading-none"
          >
            &times;
          </button>
        </div>
      )}

      <h2 className="text-3xl font-extrabold text-blue-700 mb-6 border-b pb-2">
        Create a New Post
      </h2>

      <form className="space-y-6">
        {/* Title Input */}
        <div>
          <label
            htmlFor="post-title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Post Title
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="Title for your post"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>

        {/*Where the user inputs their project description*/}
        <div>
          <label
            htmlFor="post-description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Post description
          </label>

          <textarea
            id="post-content"
            rows="6"
            placeholder="Write a detailed description of the project that you wnat funded to attract the right sponsors..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 resize-y transition duration-150"
          ></textarea>
        </div>

        {/*Where the user inputs their project picture for the post*/}
        <div>
          <label
            htmlFor="post-thumbnail"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Post Thumbnail
          </label>
        </div>

        <div className="mb-6">
          <label
            htmlFor="post-thumbnail#"
            className="block text-lg font-semibold text-gray-800 mb-2"
          ></label>

          <input
            type="file"
            id="post-thumbnail"
            accept="image/*"
            onChange={handleThumbnailChange}
            className="block w-full text-base text-gray-700
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0
                   file:text-sm file:font-semibold
                   file:bg-purple-100 file:text-purple-700
                   hover:file:bg-purple-200"
          />

          <div className="mt-4 p-4 border rounded-lg bg-gray-50">
            <h3 className="text-base font-semibold mb-2">Thumbnail Preview</h3>

            <div className="flex items-center space-x-4">
              {/* The Image Tag uses the temporary URL */}
              <img
                src={thumbnailUrl}
                alt="Thumbnail Preview"
                className="w-32 h-24 object-cover rounded shadow"
              />
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            Upload a single image (e.g. JPEG or PNG) to use as the post preview
            thumbnail.
          </p>
        </div>

        <div className="mb-4">
          <label
            htmlFor="file-upload"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Upload files (Optional)
          </label>

          {/* choose files button, which allows u to upload from your device which is an extra funtionality that ive added*/}
          <input
            type="file"
            id="file-upload" // Link to the label above
            multiple // Allows user to select more than one file
            className="block w-full text-sm text-gray-500
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-full file:border-0
                   file:text-sm file:font-semibold
                   file:bg-indigo-50 file:text-indigo-700
                   hover:file:bg-indigo-100"
          />
        </div>

        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            //recalls the navigate to the my posts code
            onClick={handleSaveDraft}
            className="w-full bg-orange-400 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg hover:scale-105 hover:shadow-lg transition duration-300"
          >
            Save Draft
          </button>

          {/* Post button*/}
          <button
            type="button"
            //creates a popup when the publish button is clicked
            //recursive so this recalls the constant above to navigate back to the myposts page once the user clicks publish post
            onClick={handlePublish}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg hover:scale-105 hover:shadow-lg transition duration-300"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostPage;
