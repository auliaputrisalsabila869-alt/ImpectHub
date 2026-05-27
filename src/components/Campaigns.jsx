import React from "react";

const campaigns = [
  {
    id: 1,
    category: "Pendidikan",
    categoryColor: "bg-yellow-100 text-yellow-700",
    title: "Bantuan Pendidikan untuk Anak Pedalaman",
    org: "Yayasan Cahaya Pendidikan",
    raised: 45750000,
    target: 100000000,
    progress: 45.8,
    donors: 892,
    daysLeft: 23,
    fraudScore: 98.5,
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=200&fit=crop",
  },
  {
    id: 2,
    category: "Kesehatan",
    categoryColor: "bg-blue-100 text-blue-700",
    title: "Program Kesehatan Masyarakat Desa Terpencil",
    org: "Komunitas Sehat Indonesia",
    raised: 67200000,
    target: 80000000,
    progress: 84.0,
    donors: 1243,
    daysLeft: 15,
    fraudScore: 97.2,
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=200&fit=crop",
  },
  {
    id: 3,
    category: "Bencana",
    categoryColor: "bg-red-100 text-red-700",
    title: "Bantuan Bencana Banjir - Kebutuhan Darurat",
    org: "PMI & Relawan Nusantara",
    raised: 123500000,
    target: 150000000,
    progress: 82.3,
    donors: 2156,
    daysLeft: 7,
    fraudScore: 99.1,
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=400&h=200&fit=crop",
  },
  {
    id: 4,
    category: "Lingkungan",
    categoryColor: "bg-green-100 text-green-700",
    title: "Pembangunan Sumur Bor untuk Air Bersih",
    org: "Yayasan Air Kehidupan",
    raised: 28900000,
    target: 50000000,
    progress: 57.8,
    donors: 567,
    daysLeft: 30,
    fraudScore: 96.8,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=200&fit=crop",
  },
  {
    id: 5,
    category: "Sosial",
    categoryColor: "bg-pink-100 text-pink-700",
    title: "Panti Asuhan - Renovasi & Kebutuhan Anak",
    org: "Rumah Harapan Anak Bangsa",
    raised: 34200000,
    target: 75000000,
    progress: 45.6,
    donors: 734,
    daysLeft: 20,
    fraudScore: 98.3,
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=200&fit=crop",
  },
  {
    id: 6,
    category: "Pendidikan",
    categoryColor: "bg-yellow-100 text-yellow-700",
    title: "Program Beasiswa Mahasiswa Kurang Mampu",
    org: "Yayasan Generasi Cemerlang",
    raised: 52800000,
    target: 100000000,
    progress: 52.8,
    donors: 1089,
    daysLeft: 45,
    fraudScore: 97.9,
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=200&fit=crop",
  },
];

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

// Tambahan onDonasi sebagai prop
export default function Campaigns({ onDonasi }) {
  return (
    <section id="kampanye" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
            Kampanye Terverifikasi AI
          </h2>

          <p className="text-gray-500 text-base max-w-md mx-auto">
            Semua kampanye telah melewati AI Fraud Detection dan monitoring
            real-time
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {campaigns.map((c) => (
            <div
              key={c.id}
              className="card-hover bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden"
            >
              <div className="relative">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-44 object-cover"
                />

                <div className="absolute top-3 left-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.categoryColor}`}
                  >
                    {c.category}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="flex items-center gap-1 bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2.5"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    AI Verified
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base mb-1 leading-snug">
                  {c.title}
                </h3>

                <p className="text-xs text-gray-400 mb-4">{c.org}</p>

                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-bold text-purple-600">
                    {formatRupiah(c.raised)}
                  </span>

                  <span className="text-gray-400 text-xs">
                    dari {formatRupiah(c.target)}
                  </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-2 mb-1.5">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-700"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>

                <p className="text-xs text-gray-400 mb-4">
                  {c.progress}% tercapai
                </p>

                <div className="flex justify-between text-xs text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>

                    {c.donors.toLocaleString("id-ID")} donatur
                  </span>

                  <span className="flex items-center gap-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>

                    {c.daysLeft} hari lagi
                  </span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1 text-xs text-green-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 live-dot inline-block"></span>
                    Fraud Score: {c.fraudScore}%
                  </span>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2"
                  >
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  </svg>
                </div>

                {/* Tombol Donasi */}
                <button
                  onClick={() => onDonasi()}
                  className="w-full btn-primary text-white text-sm font-semibold py-3 rounded-xl"
                >
                  Donasi Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}