import { useEffect, useRef } from 'react'
import { ChatMessages } from './ChatMessages';
import './ChatMessagesList.css';

export function ChatMessagesList({chatMessages}) {
    const chatMessagesContainer = useRef(null);
    useEffect(() => {
      const containerElem = chatMessagesContainer.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
    }, [chatMessages]);
    return (
      <div className='chat-messages-container'
      ref={chatMessagesContainer}>
        {chatMessages.map((chatMessage) => {
          return (
            <ChatMessages 
              message={chatMessage.message}
              sender={chatMessage.sender}
              key={chatMessage.id}
            />
          );
        })}
      </div>
    );
  }