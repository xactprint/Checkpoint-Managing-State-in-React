import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import TaskProvider from "./context/TaskProvider";
import "./index.css";

const root = createRoot(
  document.getElementById("root")
);

root.render(
  <StrictMode>
    <TaskProvider>
      <App />
    </TaskProvider>
  </StrictMode>
);