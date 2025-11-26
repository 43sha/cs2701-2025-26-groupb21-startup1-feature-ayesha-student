import React from 'react';
import '../App.css';
import './List/Messages.css';
import UserList from './List/UserList';
import UserInfo from './List/UserInfo';
import SearchBar from './List/SearchBar';



const MessagesPage = () => {
    return (
        <div className='messages-page'>
            <div className='container'>

                <div className="List">
                    <SearchBar />
                    <UserInfo />
                    <UserList />
                </div>

                <div className="Chat">Chat</div>

                <div className="Details">Details</div>

            </div>
        </div>
    );
};

export default MessagesPage;