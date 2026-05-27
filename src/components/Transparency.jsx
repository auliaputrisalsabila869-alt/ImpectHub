import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const barData = [
  { name: "Jan", donasi: 25000000, tersalurkan: 22000000 },
  { name: "Feb", donasi: 28000000, tersalurkan: 25000000 },
  { name: "Mar", donasi: 24000000, tersalurkan: 22000000 },
  { name: "Apr", donasi: 31000000, tersalurkan: 29000000 },
  { name: "Mei", donasi: 38000000, tersalurkan: 35000000 },
];

const pieData = [
  { name: "Penerima Manfaat", value: 85, color: "#7C3AED" },
  { name: "Operasional", value: 10, color: "#8B5CF6" },
  { name: "Audit & Verifikasi", value: 5, color: "#EC4899" },
];

const statsCards = [
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>,
    borderColor: "border-l-purple-500", value: "Rp 15.2M", label: "Total Terkumpul",
    sub: "+12% dari bulan lalu", subColor: "text-green-500", badge: null, trend: "up",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    borderColor: "border-l-violet-500", value: "8,432", label: "Total Donatur",
    sub: "+8% dari bulan lalu", subColor: "text-green-500", badge: null, trend: "up",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
    borderColor: "border-l-pink-500", value: "1,234", label: "Penerima Aktif",
    sub: "Real-time tracking", subColor: "text-gray-400", badge: null, trend: "dot",
  },
  {
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    borderColor: "border-l-green-500", value: "99.8%", label: "AI Accuracy",
    sub: "0 fraud detected", subColor: "text-green-500", badge: "Active", trend: null,
  },
];

function formatRupiah(val) {
  if (val >= 1000000) return "Rp " + (val / 1000000).toFixed(0) + "M";
  return "Rp " + val.toLocaleString("id-ID");
}

export default function Transparency() {
  return (
    <section id="transparansi" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 mb-5 shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" />
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
            <span className="text-sm font-medium text-purple-600">100% Transparansi</span>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Dashboard Transparansi Real-time</h2>
          <p className="text-gray-500 max-w-md mx-auto">
            Pantau setiap rupiah donasi Anda dengan teknologi blockchain dan AI monitoring
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {statsCards.map((s) => (
            <div key={s.label} className={`bg-white rounded-2xl border border-gray-100 border-l-4 ${s.borderColor} p-5 shadow-sm`}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">{s.icon}</div>
                {s.badge && <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{s.badge}</span>}
                {s.trend === "up" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
                  </svg>
                )}
                {s.trend === "dot" && <span className="w-2 h-2 rounded-full bg-pink-400 live-dot mt-1"></span>}
              </div>
              <p className="text-2xl font-extrabold text-gray-900 mb-0.5">{s.value}</p>
              <p className="text-sm text-gray-500 mb-1">{s.label}</p>
              <p className={`text-xs font-medium ${s.subColor}`}>{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-gray-800 mb-6">Distribusi Dana</h3>
            <div className="flex flex-col md:flex-row items-center gap-6">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3 flex-1">
                {pieData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-gray-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-800">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-base font-bold text-gray-800 mb-6">Tren Donasi & Penyaluran</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barCategoryGap="30%">
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
                <YAxis tickFormatter={(v) => formatRupiah(v)} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#9CA3AF" }} width={60} />
                <Tooltip formatter={(val, name) => [formatRupiah(val), name === "donasi" ? "Donasi" : "Tersalurkan"]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }} />
                <Bar dataKey="donasi" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                <Bar dataKey="tersalurkan" fill="#A78BFA" radius={[6, 6, 0, 0]} />
                <Legend formatter={(val) => (val === "donasi" ? "Donasi" : "Tersalurkan")} wrapperStyle={{ fontSize: 12, color: "#6B7280" }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}