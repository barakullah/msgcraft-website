
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import { PrivacyPolicy } from "./components/PrivacyPolicy.tsx";
  import "./index.css";

  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const page = path === "/privacy-policy" ? <PrivacyPolicy /> : <App />;

  createRoot(document.getElementById("root")!).render(page);
