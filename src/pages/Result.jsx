import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import ResultTopBar from "../components/ResultTopBar";
import ResultSidebar from "../components/ResultSidebar";
import ResultCard from "../components/ResultCard";
import ATSAnalysis from "../components/ATSAnalysis";
import SuggestionsBox from "../components/SuggestionsBox";

export default function ResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

 
  const report = state?.report;

  if (!report) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f6fbff]">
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

    <div className="min-h-screen bg-gradient-to-b from-[#f6fbff] to-white">

      <ResultTopBar />
      <ResultSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <main
        className={`pt-12 px-6 transition-all duration-300
        ${sidebarOpen ? "ml-64" : "ml-16"}`}
      >
        <div
          className={`mx-auto transition-all duration-300
          ${sidebarOpen ? "max-w-4xl" : "max-w-6xl"}`}
        >
        
          <ResultCard report={report} />

         
          {report.atsAnalysis && (
            <div className="mt-12">
              <ATSAnalysis data={report.atsAnalysis} />
            </div>
          )}

         
          {report.suggestions && (
            <SuggestionsBox suggestions={report.suggestions} />
          )}
        </div>
      </main>
    </div>
  );
}
