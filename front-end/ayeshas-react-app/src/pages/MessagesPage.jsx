import React, { useState } from "react";
import "./MessagesPage.css";

// Sample data for the conversation list
const initialConversations = [
  {
    id: 1,
    name: "TechCorp Innovations",
    lastMessage: "The application process is now open.",
    time: "10:30 AM",
    unread: 2,
  },
  {
    id: 2,
    name: "Global Education Fund",
    lastMessage: "We need clarification on your essay.",
    time: "Yesterday",
    unread: 0,
  },
  {
    id: 3,
    name: "Startup Accelerator Group",
    lastMessage: "Your profile looks promising!",
    time: "Fri",
    unread: 0,
  },
  {
    id: 4,
    name: "Academic Research Foundation",
    lastMessage: "Thanks for sending the documents.",
    time: "01/05/25",
    unread: 1,
  },
];

// Sample messages for the active chat
const sampleMessages = [
  {
    id: 1,
    text: "Hello, I'm a student interested in your mentorship program. Could you share more details on the submission deadline?",
    sender: "student",
    time: "9:45 AM",
  },
  {
    id: 2,
    text: "Welcome! The deadline for the first round is next Friday. Which specific scholarship are you applying for?",
    sender: "sponsor",
    time: "9:50 AM",
  },
  {
    id: 3,
    text: "I'm applying for the 'Future Innovators Scholarship'. Thank you!",
    sender: "student",
    time: "9:55 AM",
  },
];

// Avatar component (Placeholder)
const Avatar = ({ name }) => (
  <div className="avatar">
    {name.charAt(0)}
  </div>
);

const MessagesPage = () => {
  const [conversations] = useState(initialConversations);
  const [activeChat, setActiveChat] = useState(initialConversations[0]);
  const [messages] = useState(sampleMessages);

  return (
    <div className="messages-container">
      <h1 className="messages-header">
        Messages
      </h1>

      <div className="messages-wrapper">
        {/* 1. Conversation List (Left Panel) */}
        <div className="conversation-list">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search sponsors..."
              className="search-input"
            />
          </div>

          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`conversation-item ${
                activeChat.id === conv.id ? "conversation-item-active" : ""
              }`}
              onClick={() => setActiveChat(conv)}
            >
              <Avatar name={conv.name} />
              <div className="conversation-content">
                <div className="conversation-header">
                  <p className="conversation-name">
                    {conv.name}
                  </p>
                  <span className="conversation-time">{conv.time}</span>
                </div>
                <p className="conversation-preview">
                  {conv.lastMessage}
                </p>
              </div>
              {conv.unread > 0 && (
                <span className="unread-badge">
                  {conv.unread}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* 2. Chat Window (Right Panel) */}
        <div className="chat-window">
          {/* Chat Header */}
          <div className="chat-header">
            <Avatar name={activeChat.name} />
            <h3 className="chat-title">
              {activeChat.name}
            </h3>
          </div>

          {/* Messages Area */}
          <div className="messages-area">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message-wrapper ${
                  msg.sender === "student" ? "message-right" : "message-left"
                }`}
              >
                <div
                  className={`message-bubble ${
                    msg.sender === "student"
                      ? "message-bubble-student"
                      : "message-bubble-sponsor"
                  }`}
                >
                  <p className="message-text">{msg.text}</p>
                  <span className={`message-time ${
                    msg.sender === "student" ? "message-time-student" : "message-time-sponsor"
                  }`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Field */}
          <div className="message-input-container">
            <div className="message-input-wrapper">
              <input
                type="text"
                placeholder="Type your message here..."
                className="message-input"
              />
              <button className="send-button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="send-icon"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;