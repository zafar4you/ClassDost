import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Create a root element to render the app into
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
