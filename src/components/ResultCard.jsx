// src/components/ResultCard.jsx
import React from "react";

export default function ResultCard({ report }) {
  const hasData = !!report;
  const score = Math.round(report?.overall ?? 0);
  const missing = report?.missing_keywords ?? report?.suggestions ?? [];

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* ================= MATCH SCORE ================= */}
        <div className="text-center">
          <h4 className="text-xl font-semibold text-[#00366B] mb-6">
            Match Score
          </h4>

          {/* Circular Progress */}
          <div className="relative w-44 h-44 mx-auto">
            <svg className="w-full h-full rotate-[-90deg]">
              <circle
                cx="88"
                cy="88"
                r="76"
                stroke="#e6edf5"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="88"
                cy="88"
                r="76"
                stroke="#00366B"
                strokeWidth="12"
                fill="none"
                strokeDasharray={2 * Math.PI * 76}
                strokeDashoffset={
                  hasData
                    ? 2 * Math.PI * 76 -
                      (score / 100) * (2 * Math.PI * 76)
                    : 2 * Math.PI * 76
                }
                strokeLinecap="round"
                className="transition-all duration-700"
              />
            </svg>

            {/* Percentage */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl font-extrabold text-[#00366B]">
                {hasData ? `${score}%` : "—"}
              </span>
            </div>
          </div>

          <p className="mt-4 text-[#2f4b6e] text-sm">
            Resume & Job Description compatibility score
          </p>
        </div>

        {/* ================= MISSING KEYWORDS ================= */}
        <div>
          <h4 className="text-xl font-semibold text-[#00366B] mb-6">
            Missing Keywords
          </h4>

          {hasData && missing.length ? (
            <div className="flex flex-wrap gap-3">
              {missing.map((k, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full 
                             bg-[#eef4fb] text-[#2f4b6e] 
                             text-sm font-medium"
                >
                  {k}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[#2f4b6e] text-sm">
              No suggestions yet
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
