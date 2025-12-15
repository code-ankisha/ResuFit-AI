import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function NavBar({ onAboutClick }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#00366B] flex items-center justify-center text-white font-extrabold text-lg">
            R
          </div>
          <span className="text-[26px] font-extrabold text-[#00366B]">
            ResuFit
          </span>
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-8 text-[16px] font-medium text-gray-700">

          <button
            onClick={onAboutClick}
            className="hover:text-[#00366B]"
          >
            About
          </button>

          {/* 🔒 USER NOT LOGGED IN */}
          {!user && (
            <>
              <Link to="/login" className="hover:text-[#00366B]">
                Login
              </Link>

              <Link
                to="/signup"
                className="px-6 py-2 bg-[#00366B] text-white rounded-lg hover:bg-[#002b55]"
              >
                Sign Up
              </Link>
            </>
          )}

          {/* ✅ USER LOGGED IN */}
          {user && (
            <button
              onClick={() => navigate("/dashboard")}
              className="px-6 py-2 bg-[#00366B] text-white rounded-lg hover:bg-[#002b55]"
            >
              Dashboard
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}
