import React, { useState } from 'react';
import '../../App.css';
import AddIcon from '../../components/AddIcon';
import RemoveIcon from '../../components/RemoveIcon';

const SearchBar = () => {
    const [addMode, setAddMode] = useState(false);
    /**if addMode is set to true = shows minues sign */

    return (
        <>
            <div className="topChatList">
                <div className="SearchBar">
                    <img src="" alt="" />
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