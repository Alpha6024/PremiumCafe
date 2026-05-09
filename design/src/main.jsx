import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import Hero from "./components/hero";
import CoupleBooking from "./components/CoupleBooking";
import SoloBooking from "./components/SoloBooking";
import FamilyBooking from "./components/FamilyBooking";
import FriendsBooking from "./components/FriendsBooking";

const router = createBrowserRouter([
  { path: "/", element: <Hero /> },
  { path: "/book/couple", element: <CoupleBooking /> },
  { path: "/book/solo", element: <SoloBooking /> },
  { path: "/book/family", element: <FamilyBooking /> },
  { path: "/book/friends", element: <FriendsBooking /> },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
