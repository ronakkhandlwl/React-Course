import { useState } from 'react'
import './App.css'
import { ChatInput } from './component/ChatInput';
import { ChatMessagesList } from './component/ChatMessagesList';

function App() {

  const [chatMessages, setChatMessages] = useState([]);
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return (
    <>
      <div className='chat-container'>
        <ChatMessagesList
          chatMessages={chatMessages}/>
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}/>
      </div>
    </>
  );
}

export default App
