import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Campaigns from "./components/Campaigns";
import Transparency from "./components/Transparency";
import ActivityFeed from "./components/ActivityFeed";
import DonasiPage from "./components/DonasiPage";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [showDonasi, setShowDonasi] = useState(false);

  const scrollTo = (id) => {
    setActiveSection(id);
    setShowDonasi(false);
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  if (showDonasi) {
    return (
      <>
        <Navbar activeSection={activeSection} setActiveSection={scrollTo} />
        <DonasiPage onBack={() => { setShowDonasi(false); scrollTo("hero"); }} />
      </>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <Navbar activeSection={activeSection} setActiveSection={scrollTo} />
      <Hero setActiveSection={(id) => {
        if (id === "kampanye") { setShowDonasi(true); } else { scrollTo(id); }
      }} />
      <Campaigns onDonasi={() => setShowDonasi(true)} />
      <Transparency />
      <ActivityFeed />

      <footer className="bg-gray-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span className="font-bold text-lg">ImpactHub</span>
          </div>
          <p className="text-sm text-gray-400">© 2024 ImpactHub. Platform donasi terverifikasi AI.</p>
          <div className="flex items-center gap-1.5 border border-green-500 rounded-full px-3 py-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-xs font-semibold text-green-400">AI Protected</span>
          </div>
        </div>
      </footer>
    </div>
  );
}