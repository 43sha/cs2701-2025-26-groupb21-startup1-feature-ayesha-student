import "../../../App.css";
import AvatarIcon from '../../../components/AvatarIcon';
import BlockIcon from '../../../components//Block';
import InfoIcon from '../../../components/InfoIcon';
import { useNavigate } from "react-router-dom";

const TopChat = ({ user, onToggleBlock }) => {
  if (!user) return <div className="top">Select a user…</div>;

  return (
    <div className="top">
      <div className="user">
        <div className="img"><AvatarIcon size={80} /></div>
        <span className="UserName">{user.name}</span>
      </div>

      <div className="icons">
        <button
          className="blockBtn"
          onClick={() => onToggleBlock && onToggleBlock(user.id)}
          aria-pressed={user.blocked ? "true" : "false"}
        >
          <BlockIcon />
        </button>

        <button className="infoBtn" onClick={() => navigate('/HomePage')}>
          <InfoIcon size={40} />
        </button>
      </div>
    </div>
  );
};

export default TopChat;
