import React, { useState } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import HomePage from "./pages/Home";
import DetailPage from "./pages/DetailPage";
import HotelForm from "./components/HotelForm";
import Navbar from "../src/components/Navbar";
import Footer from "./components/Footer";
const App = () => {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Navbar search={search} setSearch={setSearch} />
      <Routes>
        <Route
          path="/"
          element={<HomePage search={search} setSearch={setSearch} />}
        />
        <Route path="/hotel/add" element={<HotelForm />} />
        <Route path="/hotel/:id/edit" element={<HotelForm />} />
        <Route path="/hotel/:id" element={<DetailPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
