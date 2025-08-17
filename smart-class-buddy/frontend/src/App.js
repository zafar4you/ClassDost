import React, { useState, useEffect } from 'react';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    // Fetch the message from the backend API
    fetch('http://localhost:8000')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        // Set the message from the backend response
        setMessage(data.message);
      })
      .catch(error => {
        // Handle any errors that occurred during the fetch
        setMessage('Failed to load message from backend.');
        console.error('There was a problem with the fetch operation:', error);
      });
  }, []); // The empty dependency array ensures this effect runs only once when the component mounts

  return (
    <div className="App">
      <header className="App-header">
        <h1>Smart Class Buddy</h1>
        <p>Message from Backend:</p>
        <h2>{message}</h2>
      </header>
    </div>
  );
}

export default App;
