// src/App.jsx
import React, { useRef, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import UploadForm from "./components/UploadForm";
import About from "./components/About";
import Login from "./pages/Login";
import Result from "./pages/Result";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ NavBar ONLY on landing
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/result" ||
    location.pathname === "/dashboard";

  const uploadRef = useRef(null);
  const aboutRef = useRef(null);

  // 🔥 highlight state
  const [highlightUpload, setHighlightUpload] = useState(false);

  // ✅ SCROLL + HIGHLIGHT (CENTER FIX)
  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center", // ⭐ THIS IS THE MAIN FIX
    });

    setHighlightUpload(true);
    setTimeout(() => setHighlightUpload(false), 2500);
  };

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleResult = (report) => {
    navigate("/result", { state: { report } });
  };

  return (
    <>
      {!hideNavbar && <NavBar onAboutClick={scrollToAbout} />}

      <Routes>
        {/* ================= LANDING ================= */}
        <Route
          path="/"
          element={
            <>
              {/* HERO */}
              <section className="hero-bg text-center py-20">
                <h1 className="hero-title">ResuFit</h1>
                <p className="hero-subtitle">
                  AI-powered Resume & Job Description Matcher
                </p>
              </section>

              {/* UPLOAD FORM */}
              <div
                ref={uploadRef}
                className="max-w-5xl mx-auto px-6 py-20"
              >
                <UploadForm
                  onResult={handleResult}
                  highlight={highlightUpload}
                />
              </div>

              {/* ABOUT */}
              <section ref={aboutRef}>
                <About onScanClick={scrollToUpload} />
              </section>
            </>
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* RESULT */}
        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result />
            </ProtectedRoute>
          }
        />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Login />} />
      </Routes>
    </>
  );
}
