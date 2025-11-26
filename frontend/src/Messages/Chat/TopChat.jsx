import '../../App.css';
import AvatarIcon from '../../components/AvatarIcon';
import BlockIcon from '../../components/Block';
import InfoIcon from '../../components/InfoIcon';

const TopChat = () => {
    return (
        <div className="top">
            <div className="user">
                <div className="img">
                    <AvatarIcon size={80} />
                </div>
                <span className="UserName">John Abraham</span>
            </div>
            <div className="icons">
                <button className="blockBtn"><BlockIcon/></button> 
                <button className="infoBtn"><InfoIcon size={40}/></button>
            </div>
        </div>
    );
};

export default TopChat;