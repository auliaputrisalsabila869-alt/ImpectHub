import React, { useState } from "react";

const campaign = {
  category: "Pendidikan",
  title: "Bantuan Pendidikan untuk Anak Pedalaman",
  org: "Yayasan Cahaya Pendidikan",
  image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=200&fit=crop",
};

const nominals = [50000, 100000, 250000, 500000, 1000000, 2500000];

function formatRupiah(num) {
  if (!num) return "Rp -";
  return "Rp " + Number(num).toLocaleString("id-ID");
}

function formatK(num) {
  if (num >= 1000000) return "Rp " + num / 1000000 + "Jt";
  return "Rp " + num / 1000 + "K";
}

// Ringkasan Donasi sidebar
function RingkasanDonasi({ amount }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-28">
      <h3 className="font-bold text-gray-900 text-lg mb-4">Ringkasan Donasi</h3>
      <img src={campaign.image} alt={campaign.title} className="w-full h-36 object-cover rounded-xl mb-4" />
      <p className="text-xs text-gray-400 mb-1">{campaign.category}</p>
      <p className="font-bold text-gray-900 text-sm mb-0.5">{campaign.title}</p>
      <p className="text-xs text-gray-400 mb-5">{campaign.org}</p>
      <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Jumlah Donasi</span>
          <span className="font-semibold text-gray-900">{formatRupiah(amount)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Biaya Admin</span>
          <span className="font-semibold text-green-500">Gratis</span>
        </div>
        <div className="border-t border-gray-100 pt-3 flex justify-between">
          <span className="font-bold text-gray-900">Total</span>
          <span className="font-bold text-purple-600">{formatRupiah(amount)}</span>
        </div>
      </div>
      <div className="mt-4 bg-green-50 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span className="text-sm font-bold text-green-700">AI Protected</span>
        </div>
        <p className="text-xs text-green-600">Transaksi Anda dilindungi dengan AI Fraud Detection real-time</p>
      </div>
    </div>
  );
}

// Step 1: Pilih Nominal
function StepNominal({ amount, setAmount, customAmount, setCustomAmount, onNext }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Pilih Jumlah Donasi</h2>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {nominals.map((n) => (
          <button
            key={n}
            onClick={() => { setAmount(n); setCustomAmount(""); }}
            className={`py-4 rounded-xl border-2 font-bold text-sm transition-all ${
              amount === n
                ? "border-purple-500 bg-purple-50 text-purple-700"
                : "border-gray-200 text-gray-700 hover:border-purple-300"
            }`}
          >
            {formatK(n)}
          </button>
        ))}
      </div>
      <div className="border border-gray-200 rounded-xl p-4 mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-3">Nominal Lain</p>
        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5">
          <span className="text-sm font-semibold text-gray-500">Rp</span>
          <input
            type="number"
            placeholder="Masukkan nominal"
            value={customAmount}
            onChange={(e) => { setCustomAmount(e.target.value); setAmount(Number(e.target.value)); }}
            className="flex-1 text-sm outline-none text-gray-800"
          />
        </div>
      </div>
      <button
        onClick={onNext}
        disabled={!amount}
        className={`w-full py-4 rounded-xl font-semibold text-white text-base transition-all ${
          amount ? "btn-primary" : "bg-gray-200 cursor-not-allowed"
        }`}
      >
        Lanjutkan
      </button>
    </div>
  );
}

// Step 2: Metode Pembayaran
function StepMetode({ metode, setMetode, onNext, onBack }) {
  const methods = [
    { id: "kartu", label: "Kartu Kredit/Debit", badge: "Populer", icon: "💳" },
    { id: "ewallet", label: "E-Wallet (GoPay, OVO, Dana)", badge: "Populer", icon: "👛" },
    { id: "bank", label: "Transfer Bank", badge: null, icon: "🏦" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Metode Pembayaran</h2>
      <div className="flex flex-col gap-3 mb-6">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setMetode(m.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
              metode === m.id
                ? "border-purple-500 bg-purple-50"
                : "border-gray-200 hover:border-purple-300"
            }`}
          >
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">
              {m.icon}
            </div>
            <span className="flex-1 font-semibold text-gray-800 text-sm">{m.label}</span>
            {m.badge && (
              <span className="text-xs font-semibold text-blue-500 bg-blue-50 px-2.5 py-1 rounded-full">
                {m.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 py-4 rounded-xl border-2 border-gray-800 font-semibold text-gray-800 hover:bg-gray-50 transition-all">
          Kembali
        </button>
        <button onClick={onNext} disabled={!metode} className={`flex-1 py-4 rounded-xl font-semibold text-white transition-all ${metode ? "btn-primary" : "bg-gray-200 cursor-not-allowed"}`}>
          Lanjutkan
        </button>
      </div>
    </div>
  );
}

// Step 3: Informasi Donatur
function StepInfo({ onNext, onBack, amount }) {
  const [form, setForm] = useState({ nama: "", email: "", telepon: "", pesan: "", anonim: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.nama) e.nama = "Nama harus diisi";
    if (!form.email) e.email = "Email harus diisi";
    if (!form.telepon) e.telepon = "Nomor telepon harus diisi";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onNext(); }, 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Informasi Donatur</h2>
      <div className="flex flex-col gap-4 mb-6">
        {[
          { key: "nama", label: "Nama Lengkap", placeholder: "Masukkan nama lengkap", type: "text" },
          { key: "email", label: "Email", placeholder: "nama@email.com", type: "email" },
          { key: "telepon", label: "Nomor Telepon", placeholder: "08xxxxxxxxxx", type: "tel" },
        ].map((f) => (
          <div key={f.key}>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{f.label}</label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all ${
                errors[f.key] ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-purple-400"
              }`}
            />
            {errors[f.key] && <p className="text-xs text-red-500 mt-1">{errors[f.key]}</p>}
          </div>
        ))}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Pesan (Opsional)</label>
          <textarea
            placeholder="Tulis pesan dukungan Anda..."
            value={form.pesan}
            onChange={(e) => setForm({ ...form, pesan: e.target.value })}
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-purple-400 transition-all resize-none"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.anonim}
            onChange={(e) => setForm({ ...form, anonim: e.target.checked })}
            className="w-4 h-4 accent-purple-600"
          />
          <span className="text-sm text-gray-700">Donasi sebagai anonim</span>
        </label>
      </div>

      {loading && (
        <div className="mb-4 bg-purple-50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-purple-700 font-medium">AI sedang memverifikasi transaksi...</span>
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 py-4 rounded-xl border-2 border-gray-800 font-semibold text-gray-800 hover:bg-gray-50 transition-all">
          Kembali
        </button>
        <button onClick={handleSubmit} className="flex-1 py-4 rounded-xl font-semibold text-white btn-primary">
          Konfirmasi Donasi
        </button>
      </div>
    </div>
  );
}

// Step 4: Verifikasi AI (loading)
function StepVerifikasi() {
  return (
    <div className="gradient-hero min-h-[60vh] flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Verifikasi Selesai!</h2>
        <p className="text-gray-500 text-sm mb-6">AI telah memverifikasi transaksi Anda</p>
        <div className="flex flex-col gap-3 mb-6">
          {["Identity Verification", "Pattern Analysis", "Fraud Score Check"].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-green-50 rounded-xl px-4 py-3">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span className="text-sm font-medium text-gray-700">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500">Fraud Score: <span className="font-bold text-green-500">99.8%</span></p>
      </div>
    </div>
  );
}

// Step 5: Sukses
function StepSukses({ amount, onHome }) {
  return (
    <div className="gradient-hero min-h-[60vh] flex items-center justify-center py-16">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-lg w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Donasi Berhasil!</h2>
        <p className="text-gray-500 text-sm mb-6">
          Terima kasih atas kontribusi Anda untuk {campaign.title}
        </p>
        <div className="bg-gradient-to-br from-blue-500 via-purple-600 to-purple-700 rounded-2xl p-6 text-white mb-6">
          <p className="text-sm text-purple-200 mb-2">Total Donasi</p>
          <p className="text-4xl font-extrabold mb-2">{formatRupiah(amount)}</p>
          <div className="flex items-center justify-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span className="text-xs text-purple-200">Terverifikasi AI - Fraud Score: 99.8%</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 mb-6 text-left">
          {[
            { color: "text-green-500", title: "AI Verification Complete", sub: "Transaksi telah diverifikasi dan aman" },
            { color: "text-blue-500", title: "Transparansi Tracking Aktif", sub: "Anda dapat memantau penyaluran dana secara real-time" },
            { color: "text-purple-500", title: "Email Konfirmasi Terkirim", sub: "Cek inbox Anda untuk detail transaksi" },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 bg-gray-50 rounded-xl px-4 py-3">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`mt-0.5 flex-shrink-0 ${item.color}`}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <div>
                <p className={`text-sm font-semibold ${item.color}`}>{item.title}</p>
                <p className="text-xs text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button onClick={onHome} className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-all text-sm">
            Kembali ke Beranda
          </button>
          <button className="flex-1 py-3.5 rounded-xl btn-primary font-semibold text-white text-sm">
            Lihat Dashboard Saya
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DonasiPage({ onBack }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState("");
  const [metode, setMetode] = useState(null);

  const handleStep3Next = () => {
    setStep(4);
    setTimeout(() => setStep(5), 3000);
  };

  if (step === 5) return <StepSukses amount={amount} onHome={onBack} />;
  if (step === 4) return <StepVerifikasi />;

  return (
    <div className="gradient-hero min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Progress bar */}
        <div className="flex items-center gap-2 mb-8">
          {["Jumlah", "Pembayaran", "Informasi"].map((label, i) => (
            <React.Fragment key={label}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-400"
                }`}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span className={`text-sm font-medium ${step === i + 1 ? "text-purple-600" : "text-gray-400"}`}>{label}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-0.5 ${step > i + 1 ? "bg-purple-400" : "bg-gray-200"}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid md:grid-cols-[1fr_360px] gap-6">
          <div>
            {step === 1 && <StepNominal amount={amount} setAmount={setAmount} customAmount={customAmount} setCustomAmount={setCustomAmount} onNext={() => setStep(2)} />}
            {step === 2 && <StepMetode metode={metode} setMetode={setMetode} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
            {step === 3 && <StepInfo onNext={handleStep3Next} onBack={() => setStep(2)} amount={amount} />}
          </div>
          <RingkasanDonasi amount={amount} />
        </div>
      </div>
    </div>
  );
}