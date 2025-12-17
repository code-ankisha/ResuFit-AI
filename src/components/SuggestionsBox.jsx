import React from "react";

export default function SuggestionsBox({ suggestions = [] }) {
  if (!suggestions.length) return null;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mt-12">
      <h2 className="text-2xl font-bold text-[#00366B] mb-2">
        AI Suggestions
        <span className="ml-3 px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
          Improvement Tips
        </span>
      </h2>

      <p className="text-gray-600 mb-6">
        Based on the job description, here are a few ways to improve your resume
        for better ATS and recruiter visibility.
      </p>

      <ul className="space-y-4">
        {suggestions.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-4 p-4 bg-[#f6fbff] rounded-xl border"
          >
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#00366B] text-white font-bold text-sm">
              {index + 1}
            </div>

            <p className="text-gray-700 text-sm leading-relaxed">
              {item}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
