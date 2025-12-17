// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { analyzeResume } from "../utils/api";

import googleLogo from "../assets/google-logo.png";
import bgWave from "../assets/download.svg";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = location.pathname === "/signup";

  
  const fromAnalyze = location.state?.fromAnalyze;
  const resumeText = location.state?.resumeText;
  const jdText = location.state?.jdText;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const afterAuthRedirect = async () => {
    if (fromAnalyze && resumeText && jdText) {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("resume", resumeText);
        formData.append("jd", jdText);

        const report = await analyzeResume(formData);
        navigate("/result", { state: { report } });
      } catch (err) {
        setError("Failed to analyze resume after login.");
      } finally {
        setLoading(false);
      }
    } else {
      navigate("/dashboard");
    }
  };


  const handleGoogle = async () => {
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      await afterAuthRedirect();
    } catch (err) {
      console.error(err);
      setError("Google login failed. Please allow popups and try again.");
    }
  };


  const handleSubmit = async () => {
    setError("");
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      await afterAuthRedirect();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6fbff] relative">
      <img src={bgWave} alt="" className="absolute bottom-0 w-full" />

    
      <div className="z-10 w-full max-w-md">

     
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#00366B] flex items-center justify-center text-white font-extrabold text-xl">
            R
          </div>
          <span className="text-3xl font-extrabold text-[#00366B]">
            ResuFit
          </span>
        </div>


        <div className="bg-white rounded-2xl shadow-xl">
          <div className="px-8 py-6 border-b text-center">
            <h2 className="text-2xl font-bold text-[#00366B]">
              {isSignup ? "Sign up" : "Login"} to ResuFit
            </h2>
          </div>

          <div className="px-8 py-6">
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 rounded">
                {error}
              </div>
            )}

          
            <button
              type="button"
              onClick={handleGoogle}
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 border rounded-lg py-3 mb-6 hover:bg-blue-50"
            >
              <img src={googleLogo} className="w-5 h-5" alt="Google" />
              Continue with Google
            </button>

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded px-4 py-3 mb-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password (min 6 chars)"
              className="w-full border rounded px-4 py-3 mb-6"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-[#00366B] text-white py-3 rounded-lg font-semibold"
            >
              {loading ? "Processing..." : isSignup ? "Create Account" : "Login"}
            </button>
          </div>

          <div className="pb-6 text-center text-sm">
            {isSignup ? (
              <>Already have an account? <Link to="/login" className="text-[#00366B] font-medium">Login</Link></>
            ) : (
              <>Don’t have an account? <Link to="/signup" className="text-[#00366B] font-medium">Sign up</Link></>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
