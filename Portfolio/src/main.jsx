import React from "react";
import { createRoot } from "react-dom/client";
import Portfolio from "./Portfolio";

const root = document.getElementById("root");
createRoot(root).render(
  <React.StrictMode>
    <Portfolio />
  </React.StrictMode>
);
