import React from 'react';
import ReactDOM from 'react-dom';
import App from './App'; // Ye line 'App' defined na hone ka error fix karegi

// Report web vitals ki zaroorat nahi hai simulation ke liye, toh ise hatana hi best hai
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);