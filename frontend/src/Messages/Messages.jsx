import '../App.css';
import UserList from './List/UserList';
import SearchBar from './List/SearchBar';
import TopChat from './Chat/TopChat';
import CenterChat from './Chat/CenterChat';
import BottomChat from './Chat/BottomChat';

const MessagesPage = () => {
    return (
        <div className='messages-page'>
            <div className='container'>

                <div className="List">
                    <SearchBar />
                    <UserList />
                </div>

                <div className="Chat">
                    <TopChat />
                    <CenterChat />
                    <BottomChat />   
                </div>

            </div>
        </div>
    );
};

export default MessagesPage;