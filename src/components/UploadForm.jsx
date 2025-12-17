
import React, { useState } from "react";
import { analyzeResume } from "../utils/api";
import uploadIcon from "../assets/upload-solid-full.svg";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function UploadForm({
  onResult,
  highlight,
  defaultResume = "",
  defaultJD = ""
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [resumeText, setResumeText] = useState(defaultResume);
  const [resumeFile, setResumeFile] = useState(null);
  const [jdText, setJdText] = useState(defaultJD);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeFile(file);
    setFileName(file.name);
    setResumeText(""); 
  };


  const handleClear = () => {
    setResumeFile(null);
    setFileName("");
    setResumeText("");
  };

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

    if (!user) {
      navigate("/login", {
        state: { fromAnalyze: true, resumeText, jdText },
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
      setError("Failed to analyze. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-gradient-to-b from-[#f6fbff] to-white py-16 rounded-3xl">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`bg-white rounded-3xl border p-8 shadow-xl transition-all
            ${
              highlight
                ? "border-[#00366B] ring-4 ring-blue-200"
                : "border-gray-300"
            }`}
        >
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
       
            <div>
              <label className="block text-xl font-semibold text-[#00366B] mb-3">
                Resume
              </label>

              {!resumeFile ? (
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  rows="7"
                  className="w-full p-4 border-2 border-gray-300 rounded-2xl resize-none"
                  placeholder="Paste resume text OR upload PDF/DOCX"
                />
              ) : (
              
                <div className="h-[190px] flex items-center justify-center bg-[#f6fbff] border-2 border-dashed border-blue-200 rounded-2xl">
                  <div className="flex items-center gap-3 text-lg font-semibold text-[#00366B]">
                    <span className="text-green-500 text-xl">✔</span>
                    {fileName}
                  </div>
                </div>
              )}
            </div>

          
            <div>
              <label className="block text-xl font-semibold text-[#00366B] mb-3">
                Job Description
              </label>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                rows="7"
                className="w-full p-4 border-2 border-gray-300 rounded-2xl resize-none"
                placeholder="Paste job description"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
            <div className="flex items-center gap-4">
              {!resumeFile && (
                <label className="flex items-center gap-3 px-6 py-3 bg-gray-100 border-2 border-gray-300 rounded-xl cursor-pointer">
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
              )}
            </div>

          
            <div className="flex items-center gap-4">
              {resumeFile && (
                <button
                  onClick={handleClear}
                  className="px-5 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                >
                  Clear
                </button>
              )}

              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="px-12 py-3 bg-[#00366B] text-white font-bold rounded-xl
                           hover:bg-[#002b55] transition disabled:opacity-50"
              >
                {loading ? "Analyzing..." : "Analyze Resume"}
              </button>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-500 text-center">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
