import "../../../App.css";
import AttachmentIcon from "../../../components/Visitor/AttachmentIcon";
import EmojiIcon from '../../../components/Visitor/EmojiIcon';
import SendIcon from '../../../components/Visitor/SendIcon';
import EmojiPicker from "emoji-picker-react";
import React, {useState, useRef} from 'react';
import FileUploader from "./FileUploader";

const BottomChat = ({ onSend, disabled = false }) => {
  const [openEmojiPicker, setOpenEmojiPicker] = useState(false); //boolean for emoji picker visibility
  const [text, setText] = useState(""); //stores text currently bein typed
  const [selectedFiles, setSelectedFiles] = useState([]); //stores selected files

  const fileUploaderRef = useRef(null);

  //apending emoji to text//
  const handleEmoji = (emojiData) => {
    setText(prev => prev + emojiData.emoji);
  };

  const handleSend = () => {
    if (disabled) return;
    if (!text.trim() && selectedFiles.length === 0) return;

    //passes object to messagespage to be saved//
    onSend && onSend({ text, files: selectedFiles });

    setText("");
    setSelectedFiles([]);
  };

  const handleFileUpload = (files) => {
    const filesWithUrl = files.map(file => ({
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),//display image previews or create clickable download links before the file is potentially uploaded to a remote server//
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
      return prev.filter(file => file.name !== fileName); //create a new array of files that excludes the file being removed
    });
  };

  return (
    <>
      {selectedFiles.length > 0 && (
        <div className="filePreviewArea">
          {/*maps over selectedFiles to show file name and a remove button*/}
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
