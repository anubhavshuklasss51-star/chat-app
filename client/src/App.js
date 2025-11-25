import React, { useState, useEffect } from 'react'; 
 
function App() { 
  const [message, setMessage] = useState(''); 
  const [messages, setMessages] = useState([]); 
 
  function sendMessage() { 
    if (message.trim()) { 
      setMessages([...messages, { user: 'You', text: message }]); 
      setMessage(''); 
    } 
  } 
 
  return ( 
    <div style={{ padding: '20px' }}> 
      <h1 style={{ color: 'green', textAlign: 'center' }}>?? Chat App (Basic)</h1> 
 
      <div style={{ height: '300px', border: '2px solid green', borderRadius: '10px', overflowY: 'auto', padding: '10px', background: '#f0fff0' }}> 
        {messages.map(function(msg, i) { 
          return ( 
            <div key={i} style={{ marginBottom: '8px', padding: '8px', background: 'green', color: 'white', borderRadius: '10px' }}> 
              <strong>{msg.user}:</strong> {msg.text} 
            </div> 
          ); 
        })} 
      </div> 
 
      <div style={{ marginTop: '10px', display: 'flex' }}> 
        <input 
          value={message} 
          onChange={function(e) { setMessage(e.target.value); }} 
          placeholder="Type a message..." 
          style={{ padding: '10px', flex: '1', border: '2px solid green', borderRadius: '20px' }} 
          onKeyPress={function(e) { if (e.key === 'Enter') sendMessage(); }} 
        /> 
        <button 
          onClick={sendMessage} 
          style={{ marginLeft: '10px', padding: '10px 20px', background: 'green', color: 'white', border: 'none', borderRadius: '20px' }} 
        > 
          Send 
        </button> 
      </div> 
    </div> 
  ); 
} 
 
export default App; 
