import React from "react";

export default function ATSAnalysis({ data }) {
  // 🛡️ FULL SAFETY CHECK
  if (!data || typeof data !== "object") {
    return (
      <div className="bg-white rounded-2xl p-6 shadow">
        <p className="text-gray-500">
          ATS analysis data not available.
        </p>
      </div>
    );
  }

  const Icon = ({ status }) =>
    status === "pass" ? (
      <span className="text-green-600 font-bold text-lg">✔</span>
    ) : (
      <span className="text-red-500 font-bold text-lg">✖</span>
    );

  const Section = ({ title, children }) => (
    <div className="border-t pt-5 mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        {title}
      </h3>
      {children}
    </div>
  );

  const Row = ({ label, status, message }) => (
    <div className="flex items-start gap-4 mb-3">
      <Icon status={status} />
      <div>
        {label && <p className="font-medium">{label}</p>}
        <p className="text-gray-600 text-sm">
          {message || "No details available"}
        </p>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl">
      <h2 className="text-2xl font-bold text-[#00366B] mb-2">
        Searchability
        <span className="ml-3 px-3 py-1 text-xs bg-gray-200 rounded-full">
          IMPORTANT
        </span>
      </h2>

      <p className="text-gray-600 mb-6">
        ATS checks how searchable your resume is for recruiters.
      </p>

      {/* CONTACT INFO */}
      <Section title="Contact Information">
        {Array.isArray(data.contactInformation) &&
        data.contactInformation.length > 0 ? (
          data.contactInformation.map((item, i) => (
            <Row key={i} {...item} />
          ))
        ) : (
          <p className="text-gray-500 text-sm">
            No contact information analysis available.
          </p>
        )}
      </Section>

      {/* SUMMARY */}
      <Section title="Summary">
        {data.summary ? (
          <Row {...data.summary} />
        ) : (
          <p className="text-gray-500 text-sm">
            Summary check not available.
          </p>
        )}
      </Section>

      {/* JOB TITLE MATCH */}
      <Section title="Job Title Match">
        {data.jobTitleMatch ? (
          <Row {...data.jobTitleMatch} />
        ) : (
          <p className="text-gray-500 text-sm">
            Job title comparison not available.
          </p>
        )}
      </Section>

      {/* EDUCATION */}
      <Section title="Education Match">
        {data.educationMatch ? (
          <Row {...data.educationMatch} />
        ) : (
          <p className="text-gray-500 text-sm">
            Education check not available.
          </p>
        )}
      </Section>

      {/* FILE TYPE */}
      <Section title="File Type">
        {data.fileType ? (
          <Row {...data.fileType} />
        ) : (
          <p className="text-gray-500 text-sm">
            File type check not available.
          </p>
        )}
      </Section>
    </div>
  );
}
