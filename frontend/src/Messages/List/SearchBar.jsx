import '../../App.css';
import AddIcon from '../../components/AddIcon';
import RemoveIcon from '../../components/RemoveIcon';
import React, { useState } from 'react';

const SearchBar = () => {
    const [addMode, setAddMode] = useState(false);

    return (
        <>
            <div className="topChatList">
                <div className="SearchBar">
                    <input type="text" placeholder="Search" />
                </div>

                <div
                    className="add"
                    onClick={() => setAddMode((prev) => !prev)}
                >
                    {addMode ? <RemoveIcon /> : <AddIcon />}
                </div>
            </div>
        </>
    );
};

export default SearchBar;