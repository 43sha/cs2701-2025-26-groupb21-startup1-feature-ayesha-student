import "../../../App.css";
import AttachmentIcon from "../../../components/AttachmentIcon";
import EmojiIcon from '../../../components/EmojiIcon';
import SendIcon from '../../../components/SendIcon';
import EmojiPicker from "emoji-picker-react";
import React, {useState, useRef} from 'react';
import FileUploader from "./FileUploader";

const BottomChat = ({ onSend, disabled = false }) => {
  const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
  const [text, setText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const fileUploaderRef = useRef(null);

  const handleEmoji = (emojiData) => {
    setText(prev => prev + emojiData.emoji);
  };

  const handleSend = () => {
    if (disabled) return;
    if (!text.trim() && selectedFiles.length === 0) return;

    onSend && onSend({ text, files: selectedFiles });

    setText("");
    setSelectedFiles([]);
  };

  const handleFileUpload = (files) => {
    const filesWithUrl = files.map(file => ({
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
      originalFile: file
    }));

    setSelectedFiles(filesWithUrl);
  };

  const removeFile = (fileName) => {
    setSelectedFiles(prev => {
      const fileToRemove = prev.find(file => file.name === fileName);
      if (fileToRemove) {
        URL.revokeObjectURL(fileToRemove.url);
      }
      return prev.filter(file => file.name !== fileName);
    });
  };

  return (
    <>
      {selectedFiles.length > 0 && (
        <div className="filePreviewArea">
          {selectedFiles.map((file, index) => (
            <div key={index} className="filePreviewItem">
              <p>{file.name}</p>
              <button onClick={() => removeFile(file.name)}>X</button>
            </div>
          ))}
        </div>
      )}

      <div className="bottom" style={{ position: "relative" }}>
        <button className="attach" onClick={() => fileUploaderRef.current?.openFile()}>
          <AttachmentIcon />
        </button>

        <FileUploader
          ref={fileUploaderRef}
          onSelectedFiles={handleFileUpload}
          accept="image/*,video/*,.pdf,.doc,.docx"
          multiple={true}
        />

        <input
          className="textInput"
          type="text"
          placeholder={disabled ? "User is blocked" : "Type a message..."}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
        />

        <button
          className="emoji"
          onClick={() => setOpenEmojiPicker(prev => !prev)}
          disabled={disabled}
        >
          <EmojiIcon />
        </button>

        <button
          className="sendBtn"
          onClick={handleSend}
          disabled={disabled}
        >
          <SendIcon />
        </button>
      </div>

      {openEmojiPicker && (
        <div className="emojiContainer">
          <EmojiPicker onEmojiClick={handleEmoji} />
        </div>
      )}
    </>
  );
};

export default BottomChat;
