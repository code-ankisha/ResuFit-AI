import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { jsPDF } from "jspdf";

import profileIcon from "../assets/profile-picture.png";

export default function ResultTopBar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const report = state?.report;

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

 
  const handleDownloadPDF = () => {
    if (!report) return;

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.text("ResuFit - ATS Report", 14, y);
    y += 10;

    doc.setFontSize(12);
    doc.text(`Match Score: ${report.overall}%`, 14, y);
    y += 10;

    doc.text("Missing Skills:", 14, y);
    y += 8;

    (report.missingKeywords || []).forEach((k) => {
      doc.text(`- ${k}`, 16, y);
      y += 6;
    });

    y += 6;
    doc.text("ATS Searchability:", 14, y);
    y += 8;

    const ats = report.atsAnalysis || {};
    const addLine = (label, item) => {
      if (!item) return;
      doc.text(
        `${label}: ${item.status === "pass" ? "PASS" : "FAIL"} - ${item.message}`,
        16,
        y
      );
      y += 6;
    };

    ats.contactInformation?.forEach((i) =>
      addLine(i.label, i)
    );
    addLine("Summary", ats.summary);
    addLine("Job Title Match", ats.jobTitleMatch);
    addLine("Education Match", ats.educationMatch);
    addLine("File Type", ats.fileType);

    y += 8;
    doc.text("AI Suggestions:", 14, y);
    y += 8;

    (report.suggestions || []).forEach((s) => {
      doc.text(`- ${s}`, 16, y);
      y += 6;
    });

    doc.save("ResuFit_ATS_Report.pdf");
  };


  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="h-16 border-b flex items-center justify-between px-6 bg-white">

 
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 text-white font-bold rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "#00366B" }}
        >
          R
        </div>
        <span className="text-xl font-bold text-[#00366B]">
          ResuFit
        </span>
      </div>

    
      <div className="flex items-center gap-3 relative" ref={dropdownRef}>

      
        <button
          onClick={handleDownloadPDF}
          className="px-4 py-2 text-sm bg-[#00366B] text-white rounded-lg
                     hover:bg-[#002b55] transition"
        >
          Download PDF
        </button>

       
        <button
          onClick={handlePrint}
          className="px-4 py-2 text-sm border border-[#00366B]
                     text-[#00366B] rounded-lg
                     hover:bg-[#f6fbff] transition"
        >
          Print
        </button>

       
        <img
          src={profileIcon}
          alt="profile"
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full cursor-pointer"
        />

     
        {open && (
          <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-xl z-50 overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b">
              <img
                src={profileIcon}
                alt="icon"
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm text-gray-700 truncate">
                {user?.email}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


