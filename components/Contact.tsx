"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-rpg text-red-500 mb-6 text-center glitch-effect" data-text="> FINAL BOSS CHALLENGE">
          &gt; FINAL BOSS CHALLENGE
        </h2>
        <p className="text-center font-mono text-slate-400 mb-12">
          Pilih jalur petualangan Anda selanjutnya.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Path 1: Client/Business */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border-2 border-fuchsia-600 p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-fuchsia-900/20 hover:box-glow-fuchsia transition-all relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="font-rpg text-lg text-fuchsia-400 mb-2">ZeeTech IT Solution</h3>
            <p className="font-mono text-sm text-slate-300 mb-8 z-10">
              Butuh sistem web, e-commerce, atau aplikasi kustom untuk bisnis Anda? Mari berkolaborasi!
            </p>
            <a 
              href="http://www.zeetech.my.id"
              className="mt-auto px-6 py-3 bg-fuchsia-600 text-white font-rpg text-xs hover:bg-fuchsia-500 hover:shadow-[0_0_15px_rgba(232,121,249,0.8)] transition-all z-10"
            >
              START CO-OP MISSION
            </a>
          </motion.div>

          {/* Path 2: Student/Education */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border-2 border-blue-500 p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-blue-900/20 hover:box-glow-blue transition-all relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="text-4xl mb-4">🎓</div>
            <h3 className="font-rpg text-lg text-blue-400 mb-2">ZeeTech Academy</h3>
            <p className="font-mono text-sm text-slate-300 mb-8 z-10">
              Ingin level up skill coding Anda dari novice menjadi pro? Bergabunglah dengan akademi kami.
            </p>
            <a 
              href="http://www.academy.zeetech.my.id"
              className="mt-auto px-6 py-3 bg-blue-600 text-white font-rpg text-xs hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.8)] transition-all z-10"
            >
              ENTER TRAINING GROUNDS
            </a>
          </motion.div>
        </div>

        {/* <div className="mt-16 bg-slate-900 border border-slate-700 p-8">
           <h3 className="font-rpg text-green-400 mb-6 text-center text-sm">&gt; DIRECT MESSAGE</h3>
           <form className="space-y-4 font-mono text-sm" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Player Name" 
                  className="bg-slate-950 border border-slate-700 p-3 text-slate-200 focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400 w-full"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="bg-slate-950 border border-slate-700 p-3 text-slate-200 focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400 w-full"
                />
              </div>
              <textarea 
                rows={4}
                placeholder="Message Content..."
                className="bg-slate-950 border border-slate-700 p-3 text-slate-200 focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400 w-full resize-none"
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-green-600 hover:bg-green-500 text-white font-rpg text-xs py-4 transition-colors"
              >
                SEND TRANSMISSION
              </button>
           </form>
        </div> */}
      </div>
    </section>
  );
}
