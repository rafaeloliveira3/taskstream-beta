import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import "./index.css";
import { About, Home, KanbanVerifier } from "./presentation/screens";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/new", element: <App /> },
  { path: "/about", element: <About /> },
  { path: "/:id", element: <KanbanVerifier /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
