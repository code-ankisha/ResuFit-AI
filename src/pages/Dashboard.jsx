import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardTopBar from "../components/DashboardTopBar";
import ResultSidebar from "../components/ResultSidebar";
import UploadForm from "../components/UploadForm";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleResult = (report) => {
    navigate("/result", { state: { report } });
  };

  return (
    <div className="min-h-screen bg-[#f6fbff]">

      {/* SIDEBAR */}
      <ResultSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      {/* MAIN CONTENT */}
      <main
        className={`
          transition-all duration-300
          ${sidebarOpen ? "ml-64" : "ml-16"}
          px-10 py-10
        `}
      >
        {/* 🔥 PAGE HEADER (NOT NAVBAR) */}
        <DashboardTopBar />

        {/* NEW SCAN SECTION */}
        <div className="mt-10 bg-white rounded-3xl p-8 shadow-lg">
          <h2 className="text-xl font-semibold text-[#00366B] mb-6">
            New Scan
          </h2>

          <UploadForm onResult={handleResult} />
        </div>
      </main>
    </div>
  );
}
   