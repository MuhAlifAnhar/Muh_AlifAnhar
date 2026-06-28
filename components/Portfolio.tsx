"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quests = [
  {
    id: 1,
    title: "E-Commerce Kanal Social Space",
    status: "Quest Cleared",
    period: "Des 2024 - Jan 2025",
    client: "Kafe Kanal Social Space",
    tech: ["Laravel", "Bootstrap", "MySQL", "Midtrans"],
    desc: "E-commerce website yang berfokus pada menu makanan/minuman di Kafe Kanal Social Space dengan fitur checkout dan pembayaran otomatis via Midtrans, serta fitur kelola bahan baku dan menu.",
    loot: "Sistem pemesanan online yang seamless dengan pembayaran otomatis."
  },
  {
    id: 2,
    title: "Aplikasi Kepuasan Alumni TSFIP UNM",
    status: "Quest Cleared",
    period: "Agu 2024 - Des 2024",
    client: "Universitas Negeri Makassar",
    tech: ["Livewire", "Bootstrap", "MySQL", "PWA"],
    desc: "Aplikasi web untuk mengelola data kepuasan mahasiswa Fakultas Ilmu Pendidikan di Universitas Negeri Makassar. Dilengkapi teknologi PWA dan push notifikasi sehingga dapat diakses layaknya aplikasi mobile.",
    loot: "Akses mobile-like dengan push notifikasi langsung ke pengguna."
  },
  {
    id: 3,
    title: "E-Office Infolahtadam",
    status: "Quest Cleared",
    period: "Jul 2024 - Agu 2024",
    client: "TNI AD INFOLAHTADAM HASANUDDIN",
    tech: ["Livewire", "Bootstrap", "MySQL"],
    desc: "Sistem berbasis web untuk pengelolaan dan administrasi kantor secara digital di lingkungan TNI AD. Mencakup manajemen surat masuk/keluar, pengarsipan dokumen digital, notifikasi otomatis, serta pelaporan dan pelacakan aktivitas.",
    loot: "Proses administratif manual berhasil diotomatisasi secara penuh."
  },
  {
    id: 4,
    title: "Prototype Aplikasi Andi Smart",
    status: "Quest Cleared",
    period: "Nov 2023 - Des 2023",
    client: "PT. Digital Desa Indonesia",
    tech: ["HTML", "CSS", "JavaScript"],
    desc: "Prototype aplikasi untuk memudahkan pembuatan surat dan mendapatkan informasi dari desa. Project dari program Magang di PT. Digital Desa Indonesia tahun 2023.",
    loot: "Pengalaman magang industri dan solusi digitalisasi desa."
  },
  {
    id: 5,
    title: "Fitur Pengajuan Limit",
    status: "Quest Cleared",
    period: "Jul 2025 - Agu 2025",
    client: "Perusahaan Internal (PT. Catur Putraharmonis)",
    tech: ["Laravel", "Bootstrap", "MySQL", "Telegram Bot", "WhatsApp Bot"],
    desc: "Fitur untuk Sales Counter mengajukan pertambahan limit melalui verifikasi berjenjang (Audit → Manager → Pimpinan). Terintegrasi dengan Google Spreadsheets, Bot Telegram, dan Bot WhatsApp untuk notifikasi dan pencatatan otomatis.",
    loot: "Sistem tracking status lengkap dengan multi-layer approval dan notifikasi real-time."
  },
  {
    id: 6,
    title: "Compress & Transcribe App",
    status: "Side Quest",
    period: "Jan 2026 - Sekarang",
    client: "Personal Project",
    tech: ["Next.js", "Tailwind CSS", "FastAPI (Python)", "Groq AI", "Framer Motion"],
    desc: "Aplikasi web utilitas cerdas untuk melakukan kompresi ukuran file (Gambar & PDF) tanpa penurunan kualitas visual yang signifikan, dilengkapi dengan fitur transkripsi audio ke teks menggunakan AI secara asinkron, serta sistem auto-delete file untuk menjamin privasi pengguna.",
    loot: "Platform utilitas AI dan pengolahan file yang super cepat, modern, dan aman privasinya."
  },
  {
    id: 7,
    title: "Adem-Adem Grup",
    status: "Side Quest",
    period: "2026 - #JuaraVibeCoding",
    client: "Google Cloud & Gemini AI",
    tech: ["Python", "Gemini AI", "Google Cloud Run", "Streamlit"],
    desc: "Aplikasi berbasis AI yang menjadi 'detektif informasi' sekaligus penengah cerdas untuk grup WhatsApp keluarga. Memvalidasi fakta hoaks dan merangkai klarifikasi dengan nada yang hangat melalui Adaptive Tone System (Sopan, Santai, atau Formal).",
    loot: "Solusi nyata untuk masalah sosial digital — membangun ekosistem digital yang lebih sehat.",
    link: "https://adem-adem-app-75478564466.asia-southeast2.run.app"
  },
  {
    id: 8,
    title: "AI-Powered CodeMaster SMK",
    status: "Side Quest",
    period: "Mei 2026 - Sekarang",
    client: "Kemendikdasmen (Sayembara Inovasi Pembelajaran Digital)",
    tech: ["Laravel 11", "Vue.js 3 (Inertia.js)", "Tailwind CSS", "SQLite (sql.js)", "Gemini AI API", "MySQL 8.0"],
    desc: "Platform bahan ajar digital interaktif untuk siswa SMK jurusan RPL guna menekan tingginya rasio siswa berbanding guru. Dilengkapi asisten cerdas (Smart Tutor) berbasis Gemini AI untuk debugging mandiri 24/7. Platform ini memiliki Code Editor built-in dengan Live Preview real-time untuk HTML/CSS/JS, serta SQL Playground Simulator (WebAssembly) mutakhir yang didukung AI Middleware untuk penerjemahan query on-the-fly secara presisi.",
    loot: "Mendigitalisasi ruang kelas dengan pengalaman 'learning by doing' yang canggih, interaktif, dan didampingi AI 24/7.",
  },
  {
    id: 9,
    title: "Company Profile Bakpia Malino",
    status: "Quest Cleared",
    period: "Mei 2026",
    client: "Bakpia Malino",
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
    desc: "Website company profile informatif dan modern untuk Bakpia Malino yang menampilkan keunggulan produk, varian rasa, galeri foto, serta halaman tentang kami dan kontak guna memudahkan pelanggan mengenal brand lebih dekat.",
    loot: "Platform company profile yang menarik dan responsif untuk meningkatkan brand awareness Bakpia Malino secara digital.",
  },
  {
    id: 10,
    title: "Company Profile Tawwa Stelkbox",
    status: "Quest Cleared",
    period: "Juni 2026",
    client: "Stelkbox SMK Telkom Makassar",
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
    desc: "Website company profile modern dan interaktif untuk Tawwa Stelkbox yang menyajikan informasi layanan, portofolio, visi misi, serta halaman kontak guna membangun kredibilitas dan mempermudah calon klien atau mitra untuk terhubung secara profesional.",
    loot: "Platform company profile yang elegan dan informatif untuk memperkuat identitas digital serta profesionalisme Tawwa.",
  },
  {
    id: 11,
    title: "Platform Ticketing TiketMi.id",
    status: "Quest Progress",
    period: "Apr 2026 - Sekarang",
    client: "TiketMi.id",
    tech: ["Laravel", "Tailwind CSS", "MySQL", "Payment Gateway API"],
    desc: "Platform manajemen dan pemesanan tiket online terintegrasi untuk TiketMi.id. Website ini memudahkan pengguna dalam mencari, memesan, dan melakukan pembayaran tiket event secara real-time, serta dilengkapi dengan dashboard admin yang komprehensif untuk pengelolaan event dan pelacakan transaksi.",
    loot: "Sistem pemesanan tiket yang efisien, aman, dan user-friendly untuk mengoptimalkan penjualan dan manajemen event secara digital.",
  },
];

export default function Portfolio() {
  const [selectedQuest, setSelectedQuest] = useState<typeof quests[0] | null>(null);
  const [showAll, setShowAll] = useState(false);
  
  const displayedQuests = showAll ? quests : quests.slice(0, 6);

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-rpg text-fuchsia-400 mb-12 text-center text-glow-fuchsia">
          &gt; QUEST LOG
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedQuests.map((quest) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedQuest(quest)}
              className="bg-slate-900 border border-slate-700 p-6 rounded cursor-pointer hover:border-fuchsia-500 hover:box-glow-fuchsia transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-700 to-slate-600 group-hover:from-fuchsia-500 group-hover:to-fuchsia-300 transition-colors"></div>
              
              <div className="text-xs font-rpg mb-4 space-y-2">
                <span className="block text-slate-500">{quest.period}</span>
                <span className={`inline-block px-2 py-1 rounded-sm ${
                  quest.status === 'Quest Cleared' ? 'text-green-400 bg-green-400/10' : 
                  quest.status === 'Quest Progress' || quest.status === 'Active Quest' ? 'text-yellow-400 bg-yellow-400/10' : 
                  'text-blue-400 bg-blue-400/10'
                }`}>
                  [{quest.status}]
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-100 font-mono mb-2 line-clamp-2">{quest.title}</h3>
              <p className="text-sm text-slate-400 mb-4">{quest.client}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {quest.tech.slice(0, 3).map((t, i) => (
                  <span key={i} className="text-xs bg-slate-800 text-fuchsia-300 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
                {quest.tech.length > 3 && (
                  <span className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded">
                    +{quest.tech.length - 3}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {!showAll && quests.length > 6 && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-3 font-rpg text-fuchsia-400 border border-fuchsia-500/50 rounded hover:bg-fuchsia-500 hover:text-white transition-all box-glow-fuchsia"
            >
              &gt; TAMPILKAN SEMUANYA
            </button>
          </div>
        )}

        {/* Modal Pop-up */}
        <AnimatePresence>
          {selectedQuest && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
              onClick={() => setSelectedQuest(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-slate-900 border-2 border-fuchsia-500 p-6 md:p-8 max-w-lg w-full relative box-glow-fuchsia max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedQuest(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white font-rpg"
                >
                  X
                </button>
                
                <div className="text-xs text-slate-500 font-mono mb-2">{selectedQuest.period}</div>
                <h3 className="text-2xl font-bold font-mono text-white mb-2">{selectedQuest.title}</h3>
                <div className={`inline-block px-2 py-1 text-xs font-rpg mb-6 ${
                  selectedQuest.status === 'Quest Cleared' ? 'text-green-400 bg-green-500/20' : 
                  selectedQuest.status === 'Quest Progress' || selectedQuest.status === 'Active Quest' ? 'text-yellow-400 bg-yellow-500/20' : 
                  'text-blue-400 bg-blue-500/20'
                }`}>
                  {selectedQuest.status}
                </div>

                <div className="space-y-4 font-mono text-sm text-slate-300">
                  <div>
                    <h4 className="text-fuchsia-400 mb-1">&gt; Client</h4>
                    <p>{selectedQuest.client}</p>
                  </div>
                  <div>
                    <h4 className="text-fuchsia-400 mb-1">&gt; Description</h4>
                    <p>{selectedQuest.desc}</p>
                  </div>
                  <div>
                    <h4 className="text-fuchsia-400 mb-1">&gt; Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedQuest.tech.map((t, i) => (
                        <span key={i} className="bg-slate-800 px-2 py-1 rounded text-slate-200">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-950 p-4 border border-slate-800 rounded mt-4">
                    <h4 className="text-yellow-400 font-rpg text-xs mb-2">🎁 LOOT REWARDS</h4>
                    <p className="italic text-slate-400">&quot;{selectedQuest.loot}&quot;</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
