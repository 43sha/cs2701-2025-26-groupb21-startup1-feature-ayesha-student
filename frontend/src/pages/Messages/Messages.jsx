import "../../App.css";
import React, { useState } from 'react';
import UserList from './List/UserList';
import SearchBar from './List/SearchBar';
import TopChat from './Chat/TopChat';
import CenterChat from './Chat/CenterChat';
import BottomChat from './Chat/BottomChat';
import Img from '../../assets/anton-repponen-3MNzGlQM7qs-unsplash.jpg';

const MessagesPage = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Abraham",
      blocked: false,
      messages: [{ text: "Hello, how are you?", sender: "other", time: "11:00" }]
    },
    {
      id: 2,
      name: "Ineda Braganca",
      blocked: false,
      messages: [{ text: "This looks fantastic!!", sender: "other", time: "11:02" }]
    }
  ]);

  const [selectedUser, setSelectedUser] = useState(users[0]);

  const sendMessage = ({ text, files = [] }) => {
    if (!selectedUser) return;
    if (selectedUser.blocked) return;

    const messageText = text.trim();
    if (!messageText && files.length === 0) return;

    const newMessage = {
      text: messageText,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      files
    };

    const updatedUsers = users.map(user =>
      user.id === selectedUser.id
        ? { ...user, messages: [...user.messages, newMessage] }
        : user
    );

    setUsers(updatedUsers);
    setSelectedUser(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));
  };

  const addUser = (name) => {
    if (!name.trim()) return;

    const newUser = {
      id: Date.now(),
      name,
      blocked: false,
      messages: [
        {
          text: "Say hi...",
          sender: "other",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]
    };

    setUsers(prev => [...prev, newUser]);
  };

  const toggleBlock = (userId) => {
    const updatedUsers = users.map(user =>
      user.id === userId ? { ...user, blocked: !user.blocked } : user
    );

    setUsers(updatedUsers);

    if (selectedUser?.id === userId) {
      setSelectedUser(updatedUsers.find(u => u.id === userId));
    }
  };

  const [searchUsers, setSearchUsers] = useState("");
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchUsers.toLowerCase())
  );

  const [editingMessageIndex, setEditingMessageIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (index, currentText) => {
    setEditingMessageIndex(index);
    setEditText(currentText);
  };

  const handleUpdate = () => {
    if (editingMessageIndex === null || !editText.trim()) return;

    const updatedMessages = selectedUser.messages.map((msg, i) =>
      i === editingMessageIndex
        ? { ...msg, text: editText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
        : msg
    );

    const updatedUsers = users.map(user =>
      user.id === selectedUser.id
        ? { ...user, messages: updatedMessages }
        : user
    );

    setUsers(updatedUsers);
    setSelectedUser(prev => ({ ...prev, messages: updatedMessages }));
    setEditingMessageIndex(null);
    setEditText("");
  };

  const handleDelete = (index) => {
    if (index === undefined) return;

    const messagesClone = [...selectedUser.messages];
    messagesClone.splice(index, 1);

    const updatedUsers = users.map(user =>
      user.id === selectedUser.id
        ? { ...user, messages: messagesClone }
        : user
    );

    setUsers(updatedUsers);
    setSelectedUser(prev => ({ ...prev, messages: messagesClone }));
  };

return (
  <div className="messages-page" style={{ backgroundImage: `url(${Img})` }}>
 
    <input type="checkbox" id="sidebar-active" style={{ display: "none" }} />

    <div className="container">

   
      <label htmlFor="sidebar-active" className="sideBartoggle">
     
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#595d79ff"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>

      </label>

      <div className="List">
        <SearchBar
          onAddUser={addUser}
          onSearchChange={setSearchUsers}
        />
        <UserList
          users={filteredUsers}
          selectedUser={selectedUser}
          onSelectUser={setSelectedUser}
        />
      </div>

      <div className="Chat">
        <TopChat
          user={selectedUser}
          onToggleBlock={toggleBlock}
        />

        <CenterChat
          user={selectedUser}
          onEdit={handleEdit}
          onDelete={handleDelete}
          editingMessageIndex={editingMessageIndex}
          editText={editText}
          setEditText={setEditText}
          handleUpdate={handleUpdate}
        />

        <BottomChat
          onSend={sendMessage}
          disabled={selectedUser?.blocked}
        />
      </div>
    </div>
  </div>
);
};

export default MessagesPage;
