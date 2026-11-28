import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import ListingPage from "./components/listings/ListingPage";
import NewListing from "./components/listings/NewListing";
import ShowListing from "./components/listings/ShowListing";
import EditListing from "./components/listings/EditListing";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/listings" element={<ListingPage />} />
      <Route path="/listings/new" element={<NewListing />} />
      <Route path="/listings/:id" element={<ShowListing />} />
      <Route path="/listings/:id/edit" element={<EditListing />} />
    </Routes>
  </BrowserRouter>,
);
