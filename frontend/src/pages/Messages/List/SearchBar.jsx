import '../../../App.css';
import React, { useState } from 'react';
import AddIcon from '../../../components//AddIcon';
import RemoveIcon from '../../../components//RemoveIcon';

const SearchBar = ({ onAddUser, onSearchChange}) => {
  const [popupOpen, setPopupOpen] = useState(false);  // toggle popup
  const [newUserName, setNewUserName] = useState("");

  const handleAddUser = () => {
    if (!newUserName.trim()) return;
    onAddUser(newUserName);
    setNewUserName("");
    setPopupOpen(false); // close popup after adding
  };

  const [searchText, setSearchText] = useState("");

  const handleSearchInput = (e) =>{
    const value = e.target.value;
    setSearchText(value);
    onSearchChange(value);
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
