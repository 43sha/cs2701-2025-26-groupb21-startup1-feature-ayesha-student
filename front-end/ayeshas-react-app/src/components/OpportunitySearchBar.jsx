import React from 'react';

const OpportunitySearchBar = () => {
    return (
        <div className="search-bar-container">
            {/* 1. Search Input */}
            <div className="search-input-wrapper">
                <input
                    type="text"
                    placeholder="Search posts..."
                    className="search-input"
                />
            </div>
            
            {/* 2. Category Dropdown */}
            <div className="dropdown-wrapper">
                {/* For simplicity, using a button that will look like a dropdown */}
                <button className="dropdown-button">
                    Category
                    <span className="dropdown-arrow">▼</span>
                </button>
            </div>

            {/* 3. Status Dropdown */}
            <div className="dropdown-wrapper">
                <button className="dropdown-button">
                    Status
                    <span className="dropdown-arrow">▼</span>
                </button>
            </div>
        </div>
    );
};

export default OpportunitySearchBar;