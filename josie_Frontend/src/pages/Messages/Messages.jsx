import "../../App.css";
import React, { useState } from 'react';
import UserList from './List/UserList';
import SearchBar from './List/SearchBar';
import TopChat from './Chat/TopChat';
import CenterChat from './Chat/CenterChat';
import BottomChat from './Chat/BottomChat';
import Img from '../../assets/anton-repponen-3MNzGlQM7qs-unsplash.jpg';

// Stores main list of chat users//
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
      name: "Fia Fernendes",
      blocked: false,
      messages: [{ text: "This looks fantastic!!", sender: "other", time: "11:02" }]
    }
  ]);
// Tracks which user's chat is being opened from the uSerList//
  const [selectedUser, setSelectedUser] = useState(users[0]);

  //Creates messages from user - text or files//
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

    //Iterates through each user in the user array and checks if their id matches the one of the slected user//
    const updatedUsers = users.map(user =>
      user.id === selectedUser.id
        ? { ...user, messages: [...user.messages, newMessage] } // if true a new user object is created with all the old properties and creates a new messages array, copying old messages and the adding new in it.
        : user // if false, no changes are made.
    );

    setUsers(updatedUsers);
    setSelectedUser(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));
  };

  //New users are added//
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
    // creates a new array by copying all elements from the previous state and placing the new useer at the end//
    setUsers(prev => [...prev, newUser]);
  };
  
  //if user is found, a new user object is created and the blocked property is witched to its opposite value//
  const toggleBlock = (userId) => {
    const updatedUsers = users.map(user =>
      user.id === userId ? { ...user, blocked: !user.blocked } : user
    );

    setUsers(updatedUsers);

    if (selectedUser?.id === userId) {
      setSelectedUser(updatedUsers.find(u => u.id === userId));
    }
  };

  // Filtering users in UserList- creates a new array conatining elemenst that meet the specifc condition/
  const [searchUsers, setSearchUsers] = useState("");
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchUsers.toLowerCase())
  );

  // filetered_array = old array.filter(item => condition(item))//


  //Stores the index of themessage being edited, if null, no message is being edited//
  const [editingMessageIndex, setEditingMessageIndex] = useState(null);
  //stores the actual edited text message//
  const [editText, setEditText] = useState("");
  
  //saving the index and the old message to the scracthpad//
  const handleEdit = (index, currentText) => {
    setEditingMessageIndex(index);
    setEditText(currentText);
  };


  const handleUpdate = () => {
    if (editingMessageIndex === null || !editText.trim()) return;

    //loops through all the message in the current chat and cerates new message object when found//
    const updatedMessages = selectedUser.messages.map((msg, i) =>
      i === editingMessageIndex
        ? { ...msg, text: editText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
        : msg
    );

    //same as above but does it for the user, replaced ysers entire messages array with the upadted messages//
    const updatedUsers = users.map(user =>
      user.id === selectedUser.id
        ? { ...user, messages: updatedMessages }
        : user
    );

    // updates and resets index to null and text to "", turning off edit mode//
    setUsers(updatedUsers);
    setSelectedUser(prev => ({ ...prev, messages: updatedMessages }));
    setEditingMessageIndex(null);
    setEditText("");
  };

  // code first makes a copy of the message list and than deletes a message at given index//
  const handleDelete = (index) => {
    if (index === undefined) return;

    const messagesClone = [...selectedUser.messages];
    messagesClone.splice(index, 1);
    
    //find selectedUser and gives them the messageclone wuith the deletd message//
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
