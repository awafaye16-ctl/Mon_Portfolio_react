// import React from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App";
// import "./index.css";

// createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );


// src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// 🔹 Crée la racine React et insère l’app dans la div #root (définie dans index.html)
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
