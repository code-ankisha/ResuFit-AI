import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

import googleLogo from "../assets/google-logo.png";
import bgWave from "../assets/download.svg";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = location.pathname === "/signup";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ ALWAYS REDIRECT TO DASHBOARD AFTER AUTH
  const afterAuthRedirect = () => {
    navigate("/dashboard");
  };

  // 🔹 GOOGLE LOGIN
  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      afterAuthRedirect();
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 EMAIL LOGIN / SIGNUP
  const handleSubmit = async () => {
    setError("");

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      afterAuthRedirect();
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError(
          "This email is already registered. Try logging in instead."
        );
      } else if (err.code === "auth/user-not-found") {
        setError("No account found. Please sign up first.");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/weak-password") {
        setError("Password must be at least 6 characters.");
      } else {
        setError(err.message);
      }
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center bg-[#f6fbff] overflow-hidden">

      {/* 🌊 BACKGROUND */}
      <img
        src={bgWave}
        alt="background"
        className="absolute bottom-0 left-0 w-full pointer-events-none"
      />

      {/* 🔷 LOGO */}
      <div className="mb-8 flex items-center gap-3 z-10">
        <div
          className="w-11 h-11 rounded-xl text-white font-extrabold flex items-center justify-center"
          style={{ backgroundColor: "#00366B" }}
        >
          R
        </div>
        <span className="text-2xl font-bold text-[#00366B]">
          ResuFit
        </span>
      </div>

      {/* 🧾 CARD */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl z-10">
        <div className="px-8 py-6 border-b text-center">
          <h2 className="text-2xl font-bold text-[#00366B]">
            {isSignup ? "Sign up for ResuFit" : "Login to ResuFit"}
          </h2>
        </div>

        <div className="px-8 py-6">

          {/* ❌ ERROR BOX */}
          {error && (
            <div className="mb-6 p-4 border border-red-500 bg-red-50 text-red-600 rounded-lg text-sm">
              {error}

              {isSignup && (
                <div className="mt-2">
                  <Link
                    to="/login"
                    className="font-semibold underline text-red-700"
                  >
                    Go to Login
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* GOOGLE LOGIN */}
          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-3
                       border border-gray-300 rounded-lg py-3 mb-6
                       hover:bg-blue-50 transition"
          >
            <img src={googleLogo} alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 mb-4
                       focus:ring-2 focus:ring-blue-200 outline-none"
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 mb-6
                       focus:ring-2 focus:ring-blue-200 outline-none"
          />

          {/* ACTION BUTTON */}
          <button
            onClick={handleSubmit}
            className="w-full bg-[#00366B] text-white py-3 rounded-lg
                       font-semibold hover:bg-[#002b55] transition"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>
        </div>

        {/* SWITCH */}
        <div className="pb-6 text-center text-sm text-gray-600">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <Link to="/login" className="text-[#00366B] font-semibold">
                Login
              </Link>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <Link to="/signup" className="text-[#00366B] font-semibold">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


