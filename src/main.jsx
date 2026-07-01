import React, { Suspense } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { StoreProvider } from "./context/StoreContext";
import App from "./App";
import "./styles/global.css";
import "swiper/css";
import "swiper/css/pagination";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <StoreProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="loading-screen">SO TECH</div>}>
          <App />
        </Suspense>
        <Toaster position="top-right" />
      </BrowserRouter>
    </StoreProvider>
  </React.StrictMode>,
);
