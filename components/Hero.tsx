"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-fuchsia-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-green-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        
        {/* Left: Avatar */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative group cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500 to-green-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <div className="relative w-64 h-80 bg-slate-900 rounded-lg flex items-center justify-center border-2 border-slate-700 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
               <Image src="/avatar.png" alt="Game Character Avatar" fill className="object-cover" priority />
            </div>
            {/* Cyberpunk corner brackets */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-400"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green-400"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green-400"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-400"></div>
          </div>
        </motion.div>

        {/* Right: Stats Window */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 p-4 md:p-6 rounded-lg relative overflow-hidden box-glow-fuchsia">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fuchsia-500 to-green-500"></div>
            
            <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-2 text-white relative">
              <span className="sr-only">Programmer Terkeren di Makassar</span>
              <span className="glitch-effect" data-text="Web Developer & Educator" aria-hidden="true">
                Web Developer &amp; Educator
              </span>
            </h1>
            
            <div className="mt-4 md:mt-6 space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row border-b border-slate-800 pb-2 gap-0.5">
                <span className="w-24 text-fuchsia-400 shrink-0">NAME</span>
                <span className="text-slate-300">Muh. Alif Anhar</span>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-slate-800 pb-2 gap-0.5">
                <span className="w-24 text-fuchsia-400 shrink-0">CLASS</span>
                <span className="text-slate-300">Full-Stack Sorcerer / Tech Entrepreneur</span>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-slate-800 pb-2 gap-0.5">
                <span className="w-24 text-fuchsia-400 shrink-0">GUILD</span>
                <span className="text-slate-300">ZeeTech IT Solution &amp; Academy</span>
              </div>
              <div className="flex flex-col sm:flex-row border-b border-slate-800 pb-2 gap-0.5">
                <span className="w-24 text-fuchsia-400 shrink-0">FACTION</span>
                <span className="text-slate-300">SMK Telkom Makassar</span>
              </div>
            </div>

            {/* HP / MP Bars */}
            <div className="mt-6 md:mt-8 space-y-4 font-rpg text-[9px] sm:text-[10px]">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-red-400">HP (Coding Stamina)</span>
                  <span className="text-red-400">9999/9999</span>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-sm overflow-hidden border border-slate-700">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="bg-red-500 h-full"
                  ></motion.div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-blue-400">MP (Teaching Passion)</span>
                  <span className="text-blue-400">9999/9999</span>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-sm overflow-hidden border border-slate-700">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                    className="bg-blue-500 h-full"
                  ></motion.div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
