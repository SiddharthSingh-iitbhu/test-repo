// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App3 from './App1.jsx'

// createRoot(document.getElementById('root')).render(
//     <App3 />
// )
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App1 from "./App1";   // login page
import App2 from "./App2";   // start page
import App3 from "./App3";   // game page (if any)

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* Login page */}
      <Route path="/" element={<App1 />} />

      {/* After login */}
      <Route path="/app2" element={<App2 />} />

      {/* Game page */}
      <Route path="/game" element={<App3 />} />
    </Routes>
  </BrowserRouter>
);
