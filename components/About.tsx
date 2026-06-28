"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const fullText = "Selamat datang, Traveler. Saya adalah seorang Web Developer, Entrepreneur, dan Pendidik. Di siang hari, saya menempa talenta muda di SMK Telkom Makassar. Di malam hari, saya memimpin guild ZeeTech IT Solution untuk menaklukkan berbagai quest teknologi. Apakah Anda siap memulai petualangan bersama?";

export default function About() {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText((prev) => prev + fullText.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 30); // Typing speed

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section id="about" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-rpg text-green-400 mb-8 text-center text-glow-green">
          &gt; THE LORE
        </h2>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-slate-900 border-4 border-slate-700 p-6 md:p-8 rounded-sm"
        >
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-3 h-3 bg-fuchsia-500"></div>
          <div className="absolute top-0 right-0 w-3 h-3 bg-fuchsia-500"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 bg-fuchsia-500"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-fuchsia-500"></div>
          
          {/* Dialog Speaker */}
          <div className="absolute -top-5 left-6 bg-slate-800 border-2 border-slate-600 px-4 py-1 font-rpg text-xs text-green-300">
            Alif_
          </div>

          {/* Dialog Text */}
          <div className="min-h-[120px]">
            <p className="text-lg md:text-xl font-mono leading-relaxed text-slate-300">
              {displayedText}
              <span className={`inline-block w-3 h-5 ml-1 bg-green-400 ${isTyping ? '' : 'animate-pulse'}`}></span>
            </p>
          </div>
          
          {/* Next Indicator */}
          {!isTyping && (
            <div className="absolute bottom-4 right-6 animate-bounce text-fuchsia-400 font-rpg text-xs">
              ▼
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
