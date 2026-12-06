import React from "react";
import { createRoot } from "react-dom/client";
import { PortfolioWebsite } from "./components/PortfolioWebsite";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PortfolioWebsite />
  </React.StrictMode>
);
