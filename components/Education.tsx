"use client";

import SkillTree from "./SkillTree";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-rpg text-blue-400 mb-4 text-glow-blue">
            &gt; TRAINING GROUNDS
          </h2>
          <p className="text-slate-400 font-mono">
            Membimbing para novice developer di SMK Telkom Makassar dan ZeeTech Academy menuju level tertinggi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-6 font-mono text-sm"
          >
            <div className="bg-slate-900 border-l-4 border-blue-500 p-6 rounded shadow-lg">
              <h3 className="text-xl font-bold text-white mb-2 font-rpg text-xs">SMK Telkom Makassar</h3>
              <p className="text-slate-400 mb-2">Role: Pendidik / Mentor Utama</p>
              <p className="text-slate-300">
                Mengajarkan fondasi algoritma, struktur data, dan pengembangan web modern kepada generasi penerus.
              </p>
            </div>
            
            <div className="bg-slate-900 border-l-4 border-fuchsia-500 p-6 rounded shadow-lg">
              <h3 className="text-xl font-bold text-white mb-2 font-rpg text-xs">ZeeTech Academy</h3>
              <p className="text-slate-400 mb-2">Role: Founder</p>
              <p className="text-slate-300">
                Program bootcamp intensif untuk mencetak Full-Stack Developer siap kerja dengan kurikulum berbasis industri.
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-2">
            <SkillTree />
          </div>
        </div>
      </div>
    </section>
  );
}
