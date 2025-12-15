import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ResultTopBar from "../components/ResultTopBar";
import ResultSidebar from "../components/ResultSidebar";
import ResultCard from "../components/ResultCard";
import bgWave from "../assets/download.svg";

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const report = state?.report;

  if (!report) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">No result found</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-[#00366B] text-white rounded-lg"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gray-50 overflow-hidden">

      {/* 🌊 BACKGROUND */}
      <img
        src={bgWave}
        alt="background"
        className="absolute bottom-0 left-0 w-full pointer-events-none"
      />

      {/* TOP BAR */}
      <ResultTopBar />

      {/* SIDEBAR */}
      <ResultSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      {/* RESULT CONTENT */}
      <main
        className={`
          relative z-10 pt-12 px-6
          transition-all duration-300
          ${sidebarOpen ? "ml-64" : "ml-16"}
        `}
      >
        <div
          className={`
            mx-auto transition-all duration-300
            ${sidebarOpen ? "max-w-4xl" : "max-w-6xl"}
          `}
        >
          <ResultCard report={report} />
        </div>
      </main>

    </div>
  );
}
