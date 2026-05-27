import React, { useState } from "react";

export default function Navbar({ activeSection, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: "kampanye", label: "Kampanye" },
    { id: "transparansi", label: "Transparansi" },
    { id: "impact", label: "Impact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveSection("hero")}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900">ImpactHub</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveSection(link.id)}
              className={`text-sm font-medium transition-colors ${
                activeSection === link.id ? "text-purple-600" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="flex items-center gap-1.5 border border-green-500 rounded-full px-3 py-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-xs font-semibold text-green-600">AI Protected</span>
          </div>
          <button
            onClick={() => setActiveSection("kampanye")}
            className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            Mulai Donasi
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-gray-700 mb-1"></div>
          <div className="w-5 h-0.5 bg-gray-700"></div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => { setActiveSection(link.id); setMenuOpen(false); }}
              className="text-sm font-medium text-gray-700 text-left"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { setActiveSection("kampanye"); setMenuOpen(false); }}
            className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl w-full"
          >
            Mulai Donasi
          </button>
        </div>
      )}
    </nav>
  );
}