import React from "react";
import fileCheck from "../assets/filecheck.png";
import scoreIcon from "../assets/1.png";
import usersIcon from "../assets/jobseekericon.png";

const About = ({ onScanClick }) => {
  return (
    <section className="w-full about-bg py-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-[#00366B] mb-4">
          About ResuFit
        </h2>

        <p className="text-center text-[#2f4b6e] max-w-3xl mx-auto mb-12 text-base leading-relaxed">
          ResuFit is an AI-powered resume and job description matching platform
          that helps you understand resume fit, identify gaps, and improve
          your chances of getting shortlisted.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14 text-center">

          {/* Card 1 */}
          <div
            className="group bg-white/90 backdrop-blur rounded-xl shadow-md p-6
                       transition-all duration-300 cursor-pointer
                       hover:-translate-y-2 hover:shadow-xl
                       hover:ring-1 hover:ring-blue-200"
          >
            <img
              src={fileCheck}
              alt="Smart Resume Analysis"
              className="w-14 h-14 mx-auto mb-4
                         transition-transform duration-300 group-hover:scale-110"
            />
            <h3 className="text-lg font-semibold mb-2 text-[#00366B]">
              Smart Resume Analysis
            </h3>
            <p className="text-[#2f4b6e] text-sm leading-relaxed">
              AI analyzes your resume structure, skills, and experience using
              semantic understanding instead of basic keyword matching.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="group bg-white/90 backdrop-blur rounded-xl shadow-md p-6
                       transition-all duration-300 cursor-pointer
                       hover:-translate-y-2 hover:shadow-xl
                       hover:ring-1 hover:ring-blue-200"
          >
            <img
              src={scoreIcon}
              alt="Match Score"
              className="w-14 h-14 mx-auto mb-4
                         transition-transform duration-300 group-hover:scale-110"
            />
            <h3 className="text-lg font-semibold mb-2 text-[#00366B]">
              Match Score & Insights
            </h3>
            <p className="text-[#2f4b6e] text-sm leading-relaxed">
              Get a clear match percentage with insights on missing skills,
              weak areas, and ATS improvement suggestions.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="group bg-white/90 backdrop-blur rounded-xl shadow-md p-6
                       transition-all duration-300 cursor-pointer
                       hover:-translate-y-2 hover:shadow-xl
                       hover:ring-1 hover:ring-blue-200"
          >
            <img
              src={usersIcon}
              alt="Job Seekers"
              className="w-14 h-14 mx-auto mb-4
                         transition-transform duration-300 group-hover:scale-110"
            />
            <h3 className="text-lg font-semibold mb-2 text-[#00366B]">
              Built for Job Seekers
            </h3>
            <p className="text-[#2f4b6e] text-sm leading-relaxed">
              Designed for students, freshers, and professionals to optimize
              resumes for jobs, internships, and career growth.
            </p>
          </div>

        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={onScanClick}
            className="bg-[#00366B] text-white
                       px-10 py-3 rounded-xl text-base
                       font-semibold shadow-md
                       hover:bg-[#002b55] hover:scale-105
                       transition"
          >
            Scan Your Resume
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
