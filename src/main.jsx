import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { NaveProvider } from "./context/NaveContext.jsx";
import { TemaProvider } from "./context/TemaContext.jsx";
import App from "./App.jsx";
import "./App.css";
import "./tema.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <NaveProvider>
                <TemaProvider>
                    <App />
                </TemaProvider>
            </NaveProvider>
        </BrowserRouter>
    </StrictMode>
);

