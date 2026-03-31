"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Menu, Plus, Rocket, Settings, Sidebar, User } from "lucide-react";

const Header = () => {

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close saat klik luar
  useEffect(() => {
 const handleClickOutside = (e: MouseEvent) => {
  if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
    setOpen(false);
  }
};
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <>
<header className="fixed top-0 z-20 left-0 right-0 h-14 flex items-center px-4 bg-neutral-900 ">

  <div className="flex items-center justify-end w-full">

    {/* RIGHT: avatar + dropdown */}
    <div className="flex items-center gap-2">
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 px-2 py-1 rounded-lg transition"
        >
          <img
            src="https://cdn-icons-png.freepik.com/512/2919/2919906.png"
            alt="User"
            className="w-8 h-8 rounded-full object-cover"
          />
          <span className="hidden md:block text-sm font-medium text-gray-300">
            Aris
          </span>
            <ChevronDown size={14}/>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-lg overflow-hidden z-50">
            <div className="px-4 py-3 border-b border-neutral-800">
              <p className="text-sm font-medium text-white">Aris Wahyudi</p>
              <p className="text-xs text-neutral-400">aris@email.com</p>
            </div>
            <div className="p-2">
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-neutral-800 transition">
                <User size={16} /> Profile
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-neutral-800 transition">
                <Settings size={16} /> Settings
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 rounded-lg hover:bg-neutral-800 transition">
                <LogOut size={16} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
</header>

  
    </>
  );
};

export default Header;