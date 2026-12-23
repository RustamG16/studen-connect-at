import "./lib/storageGuard";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import AppLoader from "./components/family/AppLoader";
import "./index.css";
import "./mobile.css";

createRoot(document.getElementById("root")!).render(
  <AppLoader>
    <App />
  </AppLoader>,
);
