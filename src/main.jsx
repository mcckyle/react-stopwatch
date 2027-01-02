//File name: main.jsx
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains the main React component for the React stopwatch project.

import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

import "./components/theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
