
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import KycSteps from "./pages/KycSteps";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminPanelPage from "./pages/AdminPanelPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-root">
        <Navbar />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kyc" element={<KycSteps />} />
            <Route path="/admin" element={<AdminLoginPage />} />
            <Route path="/admin/panel" element={<AdminPanelPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
