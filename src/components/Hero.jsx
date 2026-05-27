import React, { useEffect, useState } from "react";

export default function Hero({ setActiveSection }) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="gradient-hero min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-96px)]">
        {/* Left */}
        <div className={`transition-all duration-700 ${animated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-6 shadow-sm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">100% Terverifikasi AI</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Donasi dengan{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-400">
              Transparansi
            </span>{" "}
            Penuh
          </h1>

          <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-md">
            Platform donasi pertama dengan AI Fraud Detection real-time. Lihat
            bagaimana setiap rupiah Anda tersalurkan dengan jelas dan akuntabel.
          </p>

          <div className="flex gap-4 flex-wrap mb-12">
            <button onClick={() => setActiveSection("kampanye")} className="btn-primary text-white font-semibold px-7 py-3.5 rounded-xl text-base">
              Mulai Berdonasi
            </button>
            <button onClick={() => setActiveSection("transparansi")} className="bg-white border-2 border-gray-200 text-gray-800 font-semibold px-7 py-3.5 rounded-xl text-base hover:border-purple-300 transition-colors">
              Lihat Transparansi
            </button>
          </div>

          <div className="flex gap-10">
            {[
              { value: "15M+", label: "Total Donasi", color: "text-purple-600" },
              { value: "99.8%", label: "Akurasi AI", color: "text-purple-500" },
              { value: "24/7", label: "Monitoring", color: "text-pink-500" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</div>
                <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className={`transition-all duration-700 delay-200 flex flex-col gap-4 ${animated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-semibold text-gray-800">Real-time Verification</h3>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 live-dot"></span>
                <span className="text-xs font-medium text-green-500">Live</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { bg: "bg-green-50", title: "AI Fraud Check", sub: "Passed - No anomalies detected", icon: "⚡", stroke: "#10B981" },
                { bg: "bg-blue-50", title: "Transparansi Verified", sub: "Full audit trail available", icon: "↗", stroke: "#3B82F6" },
                { bg: "bg-purple-50", title: "Impact Tracking", sub: "Real-time distribution updates", icon: "🛡", stroke: "#8B5CF6" },
              ].map((item) => (
                <div key={item.title} className={`flex items-center gap-3 ${item.bg} rounded-xl p-3.5`}>
                  <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={item.stroke} strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                    <div className="text-xs text-gray-500">{item.sub}</div>
                  </div>
                  <span className="text-sm">{item.icon}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700 rounded-2xl p-6 text-white">
            <p className="text-sm font-medium text-purple-200 mb-2">Total Impact Hari Ini</p>
            <p className="text-4xl font-extrabold mb-1">Rp 124,567,890</p>
            <p className="text-sm text-purple-200">Tersalurkan ke 1,234 penerima</p>
          </div>
        </div>
      </div>
    </section>
  );
}