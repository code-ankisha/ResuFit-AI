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
  const state = location.state;

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/result";

  const uploadRef = useRef(null);
  const aboutRef = useRef(null);
  const [highlightUpload, setHighlightUpload] = useState(false);

  const scrollToUpload = () => {
    uploadRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    setHighlightUpload(true);
    setTimeout(() => setHighlightUpload(false), 2500);
  };

  const handleResult = (report) => {
    navigate("/result", { state: { report } });
  };

  return (
    <>
      {!hideNavbar && <NavBar onAboutClick={() => aboutRef.current?.scrollIntoView({ behavior: "smooth" })} />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section className="hero-bg text-center py-20">
                <h1 className="hero-title">ResuFit</h1>
                <p className="hero-subtitle">
                  AI-powered Resume & Job Description Matcher
                </p>
              </section>

              <div ref={uploadRef} className="max-w-5xl mx-auto px-6 py-20">
                <UploadForm
                  onResult={handleResult}
                  highlight={highlightUpload}
                  defaultResume={state?.resumeText}
                  defaultJD={state?.jdText}
                />
              </div>

              <section ref={aboutRef}>
                <About onScanClick={scrollToUpload} />
              </section>
            </>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result />
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Login />} />
      </Routes>
    </>
  );
}
