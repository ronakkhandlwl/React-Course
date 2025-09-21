import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessages.css';

export function ChatMessages({ message, sender }) {
    // const sender = props.sender;
    // const message = props.message;
    // const { sender, message } = props;

    return (
        <div className={sender === "robot" ? "robot-message" : "user-message"}>

            {sender === "robot" && (
                <img src={RobotProfileImage} className='chat-message-profile' />
            )}
            <div className="message-content">
                {message}
            </div>

            {sender === "user" && (
                <img src={UserProfileImage} className='chat-message-profile' />
            )}
        </div>
    );
}