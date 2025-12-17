import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  EmailAuthProvider,
  linkWithCredential,
} from "firebase/auth";
import { auth } from "../firebase";

import DashboardTopBar from "../components/DashboardTopBar";
import ResultSidebar from "../components/ResultSidebar";
import UploadForm from "../components/UploadForm";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

 
  const [showSetPassword, setShowSetPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 🔍 AUTO-DETECT LOGIN PROVIDER
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const hasGoogle = user.providerData.some(
      (p) => p.providerId === "google.com"
    );

    const hasPassword = user.providerData.some(
      (p) => p.providerId === "password"
    );

    // Google user but password NOT linked
    if (hasGoogle && !hasPassword) {
      setShowSetPassword(true);
    }
  }, []);

  // 🔗 LINK PASSWORD WITH GOOGLE ACCOUNT
  const handleSetPassword = async () => {
    setError("");
    setMessage("");

    try {
      if (!password || password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      const user = auth.currentUser;

      const credential = EmailAuthProvider.credential(
        user.email,
        password
      );

      await linkWithCredential(user, credential);

      setMessage("Password successfully set 🎉");
      setShowSetPassword(false);
      setPassword("");
    } catch (err) {
      if (err.code === "auth/provider-already-linked") {
        setMessage("Password already linked to this account.");
        setShowSetPassword(false);
      } else {
        setError(err.message);
      }
    }
  };

  const handleResult = (report) => {
    navigate("/result", { state: { report } });
  };

  return (
    <div className="min-h-screen bg-[#f6fbff]">
      <ResultSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <main
        className={`
          transition-all duration-300
          ${sidebarOpen ? "ml-64" : "ml-16"}
          px-10 py-10
        `}
      >
        <DashboardTopBar />

      
        {showSetPassword && (
          <div className="mt-6 max-w-xl bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-[#00366B] mb-2">
              Secure your account
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              You signed in with Google.  
              Set a password if you want to log in using email & password as well.
            </p>

            <input
              type="password"
              placeholder="Set password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-4 py-2 mb-3"
            />

            <button
              onClick={handleSetPassword}
              className="bg-[#00366B] text-white px-5 py-2 rounded-lg font-medium"
            >
              Set Password
            </button>

            {message && (
              <p className="mt-3 text-green-600 font-medium">{message}</p>
            )}
            {error && (
              <p className="mt-3 text-red-600 font-medium">{error}</p>
            )}
          </div>
        )}

       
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
