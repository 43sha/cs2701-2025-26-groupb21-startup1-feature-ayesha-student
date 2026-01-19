import React, { useState, useRef, forwardRef, useImperativeHandle } from "react";
import "../../../App.css";

const FileUploader = forwardRef(
  (
    {
      onSelectedFiles,
      accept = "image/jpeg,image/png,image/gif,.jpg,.jpeg,.png,.gif,.doc,application/msword,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      multiple = true,
    },
    ref
  ) => {
    const inputRef = useRef(null);
    const [files, setFiles] = useState([]);
    const [error, setError] = useState("");

    const openFile = () => {
      if (inputRef.current) inputRef.current.click();
    };

    //makes it so that the raw <input> element is not exposed to the parent//
    useImperativeHandle(ref, () => ({ openFile }));

    //converts selected files into arrays- resets each time so same file can be chosen again//
    const handleChange = (e) => {
      const selected = Array.from(e.target.files || []);

      // Prepares a list of allowed types (all lowercase and trimmed)
      const allowedTypes = accept
        .split(",")
        .map(a => a.trim().toLowerCase())
        .filter(Boolean);

      const invalid = selected.filter(file => {
        //Extract MIME type of the file
        const mime = (file.type || "").toLowerCase();

        //Extract file extension, including the dot (e.g., ".pdf")
        const ext = "." + (file.name.split(".").pop() || "").toLowerCase();

        // Check if the file's MIME type or extension is allowed
        if (allowedTypes.includes(mime) || allowedTypes.includes(ext)) {
          return false; // file is valid
        }

        return true; // file is invalid
      });

      if (invalid.length > 0) {
        setError(
          `Invalid File Type Selected: ${invalid
            .map(f => f.name)
            .join(", ")}.`
        );
        setFiles([]);
        onSelectedFiles && onSelectedFiles([]);
        setTimeout(() => setError(""), 5000); // Clear error after 5 seconds
      } else {
        setError("");
        setFiles(selected);
        onSelectedFiles && onSelectedFiles(selected);
      }

      // Reset input so the same file can be selected again
      e.target.value = ""; 
    };

    return (
      <>
        <input
          type="file"
          ref={inputRef}
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          // The input element must remain hidden, the ref handles the click
          style={{ display: "none" }} 
        />

        {/* Display the error message */}
        {error && (
          <p style={{ color: "red",  marginBottom: "10px" }}>
            {error}
          </p>
        )}
      </>
    );
  }
);

export default FileUploader;
