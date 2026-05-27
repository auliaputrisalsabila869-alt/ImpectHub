import React, { useState, useEffect } from "react";

const initialActivities = [
  { id: 1, text: "Donasi Rp 500.000 untuk Pendidikan Anak", time: "2 menit lalu", status: "Verified", statusColor: "bg-green-50 text-green-600", dot: "bg-green-400" },
  { id: 2, text: "Penyaluran Rp 2.000.000 ke Yayasan Cahaya", time: "5 menit lalu", status: "Completed", statusColor: "bg-blue-50 text-blue-600", dot: "bg-blue-400" },
  { id: 3, text: "AI Fraud Check: Kampanye #1234 Passed", time: "8 menit lalu", status: "Verified", statusColor: "bg-green-50 text-green-600", dot: "bg-green-400" },
  { id: 4, text: "Donasi Rp 1.000.000 untuk Kesehatan", time: "12 menit lalu", status: "Verified", statusColor: "bg-green-50 text-green-600", dot: "bg-purple-400" },
  { id: 5, text: "Update Impact Report: 150 penerima", time: "15 menit lalu", status: "Completed", statusColor: "bg-blue-50 text-blue-600", dot: "bg-blue-400" },
];

const newActivities = [
  { id: 6, text: "Donasi Rp 250.000 untuk Bencana Banjir", time: "Baru saja", status: "Verified", statusColor: "bg-green-50 text-green-600", dot: "bg-green-400" },
  { id: 7, text: "AI Fraud Check: Kampanye #5678 Passed", time: "1 menit lalu", status: "Verified", statusColor: "bg-green-50 text-green-600", dot: "bg-green-400" },
  { id: 8, text: "Penyaluran Rp 5.000.000 ke PMI Nusantara", time: "3 menit lalu", status: "Completed", statusColor: "bg-blue-50 text-blue-600", dot: "bg-blue-400" },
];

export default function ActivityFeed() {
  const [activities, setActivities] = useState(initialActivities);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < newActivities.length) {
        const newItem = { ...newActivities[idx], time: "Baru saja" };
        setActivities((prev) => [newItem, ...prev.slice(0, 4)]);
        setPulse(true);
        setTimeout(() => setPulse(false), 600);
        idx++;
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">Aktivitas Real-time</h3>
            <div className={`flex items-center gap-1.5 transition-all ${pulse ? "scale-110" : "scale-100"}`}>
              <span className="w-2 h-2 rounded-full bg-green-400 live-dot"></span>
              <span className="text-xs font-semibold text-green-500">Live Updates</span>
            </div>
          </div>

          <div className="flex flex-col divide-y divide-gray-50">
            {activities.map((act, i) => (
              <div
                key={act.id}
                className={`flex items-center justify-between py-4 transition-all duration-500 ${
                  i === 0 && pulse ? "bg-purple-50 -mx-6 px-6 rounded-xl" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${act.dot}`}></span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{act.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{act.time}</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0 ${act.statusColor}`}>
                  {act.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}