"use client";

import React, { useState } from "react";
import {
  Menu, Plus, Search, Folder, MoreHorizontal,
  FolderPlus, ChevronDown, ChevronRight, Sparkles,
  MessageSquare, Rocket, SidebarIcon,
  Brain
} from "lucide-react";

const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [folderOpen, setFolderOpen] = useState(true);
  const [historyOpen, setHistoryOpen] = useState(true);
  const [activeChat, setActiveChat] = useState(0);
  const [search, setSearch] = useState("");
   

  const chats = ["Chat 1", "Chat 2", "Project AI", "Belajar React"];
  const folders = ["Work", "Personal", "Ideas"];

  const filteredChats = chats.filter((chat) =>
    chat.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Toggle button (selalu terlihat di mobile) */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-3 left-3 z-50 p-2 rounded-md text-white md:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}



      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-neutral-900 transition-transform duration-300 z-50
          ${sidebarOpen ? "translate-x-0 w-72" : "-translate-x-full w-72"}
          md:translate-x-0 md:w-72`}
      >
        {/* Top */}
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <Sparkles size={18} className="text-blue-500" />
            <span>astenAI</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <SidebarIcon size={18} />
          </button>
        </div>

        {/* New Chat */}
        <button className="flex mt-8 items-center gap-2 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-sm transition group mx-3">
          <div className="w-6 h-6 flex items-center justify-center rounded-md bg-neutral-700 group-hover:bg-white transition">
            <Plus size={14} className="text-white group-hover:text-black" />
          </div>
          New Chat
        </button>

        {/* Search */}
        <div className="px-3 pb-2 mt-3">
          <div className="flex items-center gap-2 bg-neutral-800 px-3 py-2 rounded-xl">
            <Search size={14} className="text-neutral-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>
        </div>

        {/* Folder */}
        <div className="px-3 mt-8">
          <div
            className="flex items-center justify-between text-xs text-neutral-400 mb-2 cursor-pointer"
            onClick={() => setFolderOpen(!folderOpen)}
          >
            <div className="flex items-center gap-1">
              {folderOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>MY FOLDER</span>
            </div>
            <FolderPlus size={14} />
          </div>
          {folderOpen && (
            <div className="space-y-1">
              {folders.map((folder, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-800 text-sm transition group"
                >
                  <div className="flex items-center gap-2">
                    <Folder size={14} />
                    <span>{folder}</span>
                  </div>
                  <MoreHorizontal size={14} className="opacity-0 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* History */}
        <div className="flex-1 overflow-y-auto px-2 mt-8">
          <div
            className="flex items-center gap-1 text-xs text-neutral-400 px-2 mb-2 cursor-pointer"
            onClick={() => setHistoryOpen(!historyOpen)}
          >
            {historyOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            <span>HISTORY CHAT</span>
          </div>

          {historyOpen && (
            <div className="space-y-1">
              {filteredChats.map((chat, i) => {
                const isActive = activeChat === i;
                return (
                  <div
                    key={i}
                    onClick={() => setActiveChat(i)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm group cursor-pointer transition-all duration-200
                    ${isActive ? "bg-neutral-800" : "hover:bg-neutral-800/60"}`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-6 h-6 rounded-md flex items-center justify-center transition
                        ${isActive ? "bg-white" : "bg-neutral-800 group-hover:bg-neutral-700"}`}
                      >
                        <MessageSquare
                          size={14}
                          className={`${isActive ? "text-black" : "text-neutral-300"}`}
                        />
                      </div>
                      <span className={`${isActive ? "text-white" : "text-neutral-300"}`}>
                        {chat}
                      </span>
                    </div>
                    <MoreHorizontal size={14} className="opacity-0 group-hover:opacity-100" />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upgrade */}
        <div className="p-3">
          <button
            title="Unlock premium features"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-neutral-800 hover:bg-gradient-to-r hover:from-yellow-500 hover:to-orange-500 hover:text-black transition text-sm group"
          >
            <div className="flex items-center gap-2">
              <Rocket size={16} className="text-neutral-300 group-hover:text-black" />
              <span>Upgrade</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500 text-black font-semibold">
              PRO
            </span>
          </button>
        </div>
      </div>

      

    </>
  );
};

export default Sidebar;