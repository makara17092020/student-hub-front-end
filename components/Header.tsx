"use client";
import { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Settings,
  LogOut,
  X,
  Upload,
} from "lucide-react";

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative">
      <div className="bg-white p-4 rounded-4xl shadow-sm flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#a855f7] p-2 rounded-2xl">
            <GraduationCap className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl leading-tight text-slate-800">
              Student Hub
            </h1>
            <p className="text-gray-400 text-xs">Learning Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* ... Language toggle and book icon code from previous step ... */}

          {/* Profile Avatar Trigger */}
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="relative focus:outline-none"
          >
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100"
              className="w-9 h-9 rounded-full border-2 border-white shadow-sm object-cover"
              alt="profile"
            />
          </button>
        </div>
      </div>

      {/* --- DROPDOWN MENU --- */}
      {isDropdownOpen && (
        <>
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsDropdownOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl shadow-2xl z-30 border border-slate-50 overflow-hidden">
            <div className="p-4 flex items-center gap-3 border-b border-slate-50">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-slate-800 text-sm">Rika</p>
                <p className="text-xs text-slate-400">rika@gmail.com</p>
              </div>
            </div>
            <div className="p-2">
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setIsDropdownOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 rounded-2xl transition-colors"
              >
                <Settings size={18} className="text-slate-400" /> Edit Profile
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-2xl transition-colors">
                <LogOut size={18} /> Logout
              </button>
            </div>
          </div>
        </>
      )}

      {/* --- EDIT PROFILE MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 relative z-50 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Edit Profile</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            {/* Avatar Upload */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150"
                  className="w-24 h-24 rounded-3xl object-cover"
                />
                <button className="absolute -bottom-2 -right-2 bg-indigo-500 text-white p-2 rounded-xl shadow-lg border-4 border-white hover:bg-indigo-600 transition-colors">
                  <Upload size={16} />
                </button>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 px-1">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue="Rika"
                  className="w-full border border-slate-100 bg-slate-50/50 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2 px-1">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="rika@gmail.com"
                  className="w-full border border-slate-100 bg-slate-50/50 rounded-2xl px-4 py-3 text-sm text-slate-400 focus:outline-none"
                  disabled
                />
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-indigo-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-600 active:scale-[0.98] transition-all mt-2"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
