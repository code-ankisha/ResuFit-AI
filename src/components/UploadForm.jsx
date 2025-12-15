import React, { useState } from "react";
import { analyzeResume } from "../utils/api";
import uploadIcon from "../assets/upload-solid-full.svg";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UploadForm({ onResult, highlight }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ================= FILE HANDLER ================= */
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setResumeFile(file);

    if (file.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (ev) => setResumeText(String(ev.target.result));
      reader.readAsText(file);
    } else {
      setResumeText("");
    }
  };

  /* ================= ANALYZE ================= */
  const handleAnalyze = async () => {
    setError("");

    if (!resumeText.trim() && !resumeFile) {
      setError("Please paste or upload your resume.");
      return;
    }

    if (!jdText.trim()) {
      setError("Please paste the job description.");
      return;
    }

    // 🔒 BLOCK UNAUTHENTICATED USERS
    if (!user) {
      navigate("/signup", {
        state: { resumeText, jdText },
      });
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      resumeFile
        ? formData.append("file", resumeFile)
        : formData.append("resume", resumeText);
      formData.append("jd", jdText);

      const report = await analyzeResume(formData);
      onResult(report);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-3xl border p-8 shadow-xl transition-all duration-500
        ${
          highlight
            ? "border-[#00366B] ring-4 ring-blue-200"
            : "border-gray-300 hover:shadow-2xl"
        }`}
    >
      {/* ================= INPUTS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* RESUME */}
        <div>
          <label className="block text-xl font-semibold text-[#00366B] mb-3">
            Resume
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows="7"
            className="w-full p-4 border-2 border-gray-300 rounded-2xl
                       focus:ring-2 focus:ring-blue-300 focus:border-[#00366B]
                       transition resize-none"
            placeholder="Paste resume text OR upload PDF/DOCX"
          />
        </div>

        {/* JOB DESCRIPTION */}
        <div>
          <label className="block text-xl font-semibold text-[#00366B] mb-3">
            Job Description
          </label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            rows="7"
            className="w-full p-4 border-2 border-gray-300 rounded-2xl
                       focus:ring-2 focus:ring-blue-300 focus:border-[#00366B]
                       transition resize-none"
            placeholder="Paste job description"
          />
        </div>
      </div>

      {/* ================= FILE + BUTTON ================= */}
      <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* FILE PICKER */}
        <div className="flex items-center gap-4">
          <label
            className="flex items-center gap-3 px-6 py-3 bg-gray-100
                       border-2 border-gray-300 rounded-xl cursor-pointer
                       hover:bg-gray-200 transition"
          >
            <input
              type="file"
              accept=".txt,.pdf,.docx"
              onChange={handleFile}
              className="hidden"
            />
            <img src={uploadIcon} alt="Upload" className="w-5 h-5" />
            <span className="text-[#00366B] font-semibold">
              Choose File
            </span>
          </label>

          <span className="text-sm text-gray-600 font-medium">
            {fileName || "No file chosen"}
          </span>
        </div>

        {/* ANALYZE BUTTON */}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="
            px-12 py-3
            bg-[#00366B] text-white font-bold text-lg
            rounded-xl shadow-lg
            transition-all duration-300
            hover:bg-[#002b55] hover:scale-105
            active:bg-[#002b55]
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <p className="mt-4 text-sm text-red-500 text-center">
          {error}
        </p>
      )}
    </div>
  );
}
