import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";

const dom = document.getElementById("root");
const root = createRoot(dom);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
