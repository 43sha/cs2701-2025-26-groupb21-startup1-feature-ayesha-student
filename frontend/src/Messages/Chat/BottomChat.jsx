import '../../App.css';
import AttachmentIcon from '../../components/AttachmentIcon';
import EmojiIcon from '../../components/EmojiIcon';
import SendIcon from '../../components/SendIcon';
import EmojiPicker from "emoji-picker-react";
import React, { useState } from "react";

const BottomChat = () => {
    const [openEmojiPicker, setOpenEmojiPicker] = useState(false);
    const [text, setText] = useState("");

    const handleEmoji = (emojiData) => {
        setText((prev) => prev + emojiData.emoji);
    };

    return (
        <>
            <div className="bottom">
                <button className="attach">
                    <AttachmentIcon />
                </button>
                <input
                    className="textInput"
                    type="text"
                    placeholder="Type..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    className="emoji"
                    onClick={() => setOpenEmojiPicker((prev) => !prev)}
                >
                    <EmojiIcon />
                </button>
                <button className="sendBtn">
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