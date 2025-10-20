import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import FavProvider from "./context/FavContectProvider.tsx";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <FavProvider>
      <App />
    </FavProvider>
  </BrowserRouter>
);
