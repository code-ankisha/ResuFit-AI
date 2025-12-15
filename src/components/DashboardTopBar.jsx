import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import profileIcon from "../assets/profile-picture.png";

export default function DashboardTopBar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between mb-8">
      
      {/* LEFT TEXT (UNCHANGED) */}
      <div>
        <h1 className="text-3xl font-bold text-[#00366B]">
          Welcome to ResuFit!
        </h1>
        <p className="text-gray-500 mt-1">
          Let’s optimize your resume and land interviews
        </p>
      </div>

      {/* RIGHT PROFILE */}
      <div className="relative" ref={dropdownRef}>
        <img
          src={profileIcon}
          alt="profile"
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full cursor-pointer border"
        />

        {/* ✅ DROPDOWN */}
        {open && (
          <div
            className="absolute right-0 mt-3 w-72
                       bg-white rounded-2xl shadow-xl
                       border overflow-hidden z-50"
          >
            {/* EMAIL ROW */}
            <div className="flex items-center gap-4 px-5 py-4 border-b">
              <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                <img
                  src={profileIcon}
                  alt="profile"
                  className="w-6 h-6 opacity-70"
                />
              </div>
              <span className="text-sm text-gray-800 truncate">
                {user?.email}
              </span>
            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="w-full text-left px-5 py-3
                         text-gray-800 font-medium
                         hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
