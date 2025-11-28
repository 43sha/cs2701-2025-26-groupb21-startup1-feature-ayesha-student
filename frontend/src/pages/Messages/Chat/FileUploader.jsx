import React, { useState, useRef, forwardRef, useImperativeHandle } from "react";
import "../../../App.css";

const FileUploader = forwardRef(({
  onSelectedFiles,
  accept = ".png,.jpg,.jpeg,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  multiple = true
}, ref) => {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);

  const openFile = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  useImperativeHandle(ref, () => ({
    openFile
  }));

  const handleChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(selected);
    onSelectedFiles && onSelectedFiles(selected);
   
    e.target.value = null;
  };

  return (
    <input
      type="file"
      ref={inputRef}
      accept={accept}
      multiple={multiple}
      onChange={handleChange}
      style={{ display: "none" }}
    />
  );
});

export default FileUploader;
