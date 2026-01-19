import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreatePostPage.css";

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
  //handles save draft and publish post button buttons appear on screen for 10seconds and then disappear and user is redirected to myposts page or they can manually click the x button and then they are redirected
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
    <div className="createpost-container">
      {/*the alerts styling for when the user clicks save draft or publish post button*/}
      {alertMessage && (
        <div className="alert-message">
          <span>{alertMessage}</span>
          <button
            onClick={() => {
              setAlertMessage("");
              navigate("/myposts");
            }}
            className="alert-close"
          >
            &times;
          </button>
        </div>
      )}

      <h2 className="createpost-header">
        Create a New Post
      </h2>

      <form className="createpost-form">
        {/* Title Input */}
        <div className="form-group">
          <label
            htmlFor="post-title"
            className="form-label"
          >
            Post Title
          </label>
          <input
            id="post-title"
            type="text"
            placeholder="Title for your post"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
          />
        </div>

        {/*Where the user inputs their project description*/}
        <div className="form-group">
          <label
            htmlFor="post-description"
            className="form-label"
          >
            Post description
          </label>

          <textarea
            id="post-content"
            rows="6"
            placeholder="Write a detailed description of the project that you want funded to attract the right sponsors..."
            className="form-textarea"
          ></textarea>
        </div>

        {/*Where the user inputs their project picture for the post*/}
        <div className="form-group">
          <label
            htmlFor="post-thumbnail"
            className="form-label"
          >
            Post Thumbnail
          </label>
        </div>

        <div className="thumbnail-section">
          <input
            type="file"
            id="post-thumbnail"
            accept="image/*"
            onChange={handleThumbnailChange}
            className="file-input"
          />

          <div className="thumbnail-preview-container">
            <h3 className="preview-title">Thumbnail Preview</h3>

            <div className="preview-content">
              {/* The Image Tag uses the temporary URL */}
              <img
                src={thumbnailUrl}
                alt="Thumbnail Preview"
                className="preview-image"
              />
            </div>
          </div>
          <p className="thumbnail-help-text">
            Upload a single image (e.g. JPEG or PNG) to use as the post preview
            thumbnail.
          </p>
        </div>

        <div className="file-upload-section">
          <label
            htmlFor="file-upload"
            className="form-label"
          >
            Upload files (Optional)
          </label>

          {/* choose files button, which allows u to upload from your device which is an extra functionality that I've added*/}
          <input
            type="file"
            id="file-upload" // Link to the label above
            multiple // Allows user to select more than one file
            className="file-input-multiple"
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            //recalls the navigate to the my posts code
            onClick={handleSaveDraft}
            className="save-draft-btn"
          >
            Save Draft
          </button>

          {/* Post button*/}
          <button
            type="button"
            //creates a popup when the publish button is clicked
            //recursive so this recalls the constant above to navigate back to the myposts page once the user clicks publish post
            onClick={handlePublish}
            className="publish-btn"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostPage;