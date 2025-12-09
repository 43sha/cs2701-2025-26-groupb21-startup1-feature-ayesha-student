import '../../../App.css';
import React, { useState } from 'react';
import AddIcon from '../../../components/Visitor/AddIcon';
import RemoveIcon from '../../../components/Visitor/RemoveIcon';

const SearchBar = ({ onAddUser, onSearchChange}) => {
  const [popupOpen, setPopupOpen] = useState(false);  // toggle popup- boolean
  const [newUserName, setNewUserName] = useState(""); // stores the text being types by user before they lcik the add button

  //call function passed down from messages.jsx, sending the new name up for processing.
  const handleAddUser = () => {
    if (!newUserName.trim()) return;
    onAddUser(newUserName);
    setNewUserName(""); //clears input field.
    setPopupOpen(false); // close popup after adding
  };
  
  // stores text being typed in searchbar
  const [searchText, setSearchText] = useState("");

  
  const handleSearchInput = (e) =>{
    const value = e.target.value; //extarcts the current text from input field.
    setSearchText(value);// updates local state to store typed text
    onSearchChange(value);// call parent class for triggering of filtering
  }


  return (
    <div className="topChatList">
      <div className="SearchBar">
        <input type="text"
        placeholder="Search"
        value={searchText}
        onChange={handleSearchInput}/>
      </div>

      <div className="addUserWrapper">
        {/* Add/Remove Button */}
        <button className="addBtn" onClick={() => setPopupOpen(!popupOpen)}>
          {popupOpen ? <RemoveIcon /> : <AddIcon />}
        </button>

        {/* Popup input */}
        {popupOpen && (
          <div className="addUserPopup">
            <input 
              type="text"
              placeholder="New user name"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
            />
            <button onClick={handleAddUser}>Add</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
