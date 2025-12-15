import React from "react";
import { useNavigate } from "react-router-dom";

import menuIcon from "../assets/bars-solid-full.svg";
import homeIcon from "../assets/homeicon.png";
import dashboardIcon from "../assets/dashboard.png";

export default function ResultSidebar({ open, setOpen }) {
  const navigate = useNavigate();

  // 🔒 Sidebar closed → navigation disabled
  const goTo = (path) => {
    if (!open) return;
    navigate(path);
    setOpen(false);
  };

  return (
    <>
      {/* ☰ TOGGLE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-20 left-4 z-50
                   bg-white shadow-md rounded-lg p-2"
      >
        <img src={menuIcon} alt="menu" className="w-6 h-6" />
      </button>

      {/* SIDEBAR */}
      <aside
        className={`fixed top-16 left-0
        h-[calc(100vh-4rem)]
        bg-[#f6fbff] border-r shadow-sm z-40
        transition-all duration-300
        ${open ? "w-64" : "w-16"}`}
      >
        {/* MENU */}
        <div className="mt-24 flex flex-col gap-6 px-2">

          {/* HOME */}
          <button
            onClick={() => goTo("/")}
            className={`flex items-center gap-4 px-3 py-3 rounded-lg
              ${open ? "hover:bg-blue-100 cursor-pointer" : "cursor-default"}
              text-[#00366B]`}
          >
            <img src={homeIcon} className="w-6 h-6" />
            {open && <span className="font-medium">Home</span>}
          </button>

          {/* DASHBOARD */}
          <button
            onClick={() => goTo("/dashboard")}
            className={`flex items-center gap-4 px-3 py-3 rounded-lg
              ${open ? "hover:bg-blue-100 cursor-pointer" : "cursor-default"}
              text-[#00366B]`}
          >
            <img src={dashboardIcon} className="w-6 h-6" />
            {open && <span className="font-medium">Dashboard</span>}
          </button>

        </div>
      </aside>
    </>
  );
}
