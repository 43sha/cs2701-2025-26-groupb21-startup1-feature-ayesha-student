import '../../App.css';
import AvatarIcon from '../../components/AvatarIcon';

const CenterChat = () => {
    return (
        <div className="center">
            <div className="messageOther">
                <div className="texts">
                    <p>
                        Hello, How are you? I looked at your project proposal and I thought that it was
                        really interesting. I would love to discuss it further with you and see how we can
                        collaborate on this. Let me know when you're available for a chat!
                    </p>
                    <span>1 min ago</span>
                </div>
            </div>

            <div className="messageMine">
                <div className="texts">
                    <p>
                        Thank you very much for your interest! I'm glad you found the proposal intriguing.
                        I am available for a chat tomorrow afternoon or Friday morning. Let me know what works best for you.
                    </p>
                    <span>1 min ago</span>
                </div>
            </div>
        </div>
    );
};

export default CenterChat;