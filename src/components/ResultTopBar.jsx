import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import profileIcon from "../assets/profile-picture.png";

export default function ResultTopBar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Close dropdown on outside click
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
    <div className="h-16 border-b flex items-center justify-between px-6 bg-white">

      {/* LEFT LOGO */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 text-white font-bold rounded-lg flex items-center justify-center"
          style={{ backgroundColor: "#00366B" }}
        >
          R
        </div>
        <span className="text-xl font-bold text-[#00366B]">
          ResuFit
        </span>
      </div>

      {/* RIGHT PROFILE */}
      <div className="relative group" ref={dropdownRef}>

        {/* ✅ ACCOUNT LABEL (HOVER) */}
        <span
          className="
            absolute -top-7 right-0
            text-xs text-gray-500
            opacity-0
            group-hover:opacity-100
            transition
          "
        >
          Account
        </span>

        {/* PROFILE ICON */}
        <img
          src={profileIcon}
          alt="profile"
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full cursor-pointer"
        />

        {/* DROPDOWN (CLICK BASED) */}
        {open && (
          <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-xl z-50 overflow-hidden">

            <div className="flex items-center gap-3 px-4 py-3 border-b">
              <img
                src={profileIcon}
                alt="icon"
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm text-gray-700 truncate">
                {user?.email}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
