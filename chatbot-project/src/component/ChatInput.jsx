import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState('');

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    function sendMessage() {
        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: chatMessages.length + 1
            }
        ]
        setChatMessages(newChatMessages);

        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: 'robot',
                id: newChatMessages.length + 1
            }
        ])
        setInputText('');
    }

    return (
        <>
            <div className='chat-input-container'>
                <input
                    type="text"
                    placeholder="Send a message to the chatbot"
                    size="30"
                    onChange={saveInputText}
                    value={inputText}
                    className='chat-input'
                />
                <button
                    onClick={sendMessage}
                    className='send-button'
                >
                    Send
                </button>
            </div>
        </>
    );
}

export default ChatInput;
