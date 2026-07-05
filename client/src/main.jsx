import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";

import App from "./App";
import "./index.css";
import { NotificationProvider } from "./context/NotificationContext";
import { SidebarProvider } from "./context/SidebarContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SidebarProvider>
        <NotificationProvider>
          <AuthProvider>
            <Toaster position="top-right" reverseOrder={false} />

            <App />
          </AuthProvider>
        </NotificationProvider>
      </SidebarProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
