import '../../../App.css';
import AvatarIcon from '../../../components/Visitor/AvatarIcon';

//shows the latest message- last item on array//
const lastMessage = (user) => {
  const messageText = user.messages[user.messages.length - 1]?.text || '';

  if (messageText.length > 15) {
    return messageText.substring(0, 15) + '...';
  }

  return messageText;
};

//loops through the users and see if their id mastches the one sleceted//
const UserList = ({ users, selectedUser, onSelectUser }) => {
  return (
    <div className="UserList">
      {users.map((user) => (
        <div 
          key={user.id} 
          className={`items ${selectedUser?.id === user.id ? "selected" : ""}`} 
          onClick={() => onSelectUser(user)}
        >
          <AvatarIcon />
          <div className="texts">
            <span className="UserName">{user.name}</span>
            <p className="LatestMessage">
              {lastMessage(user)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};


export default UserList;
