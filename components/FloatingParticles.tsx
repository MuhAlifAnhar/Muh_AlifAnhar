"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingParticles() {
  const [particles, setParticles] = useState<{ id: number; x: number; size: number; duration: number; delay: number; isFuchsia: boolean }[]>([]);

  useEffect(() => {
    // Generate random particles on client-side to avoid hydration mismatch
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage across width
      size: Math.random() * 4 + 2, // 2px to 6px
      duration: Math.random() * 10 + 10, // 10s to 20s
      delay: Math.random() * 5, // 0 to 5s
      isFuchsia: Math.random() > 0.5 // 50% chance of being fuchsia or blue
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-sm ${p.isFuchsia ? 'bg-fuchsia-500/40 shadow-[0_0_8px_rgba(232,121,249,0.8)]' : 'bg-blue-500/40 shadow-[0_0_8px_rgba(59,130,246,0.8)]'}`}
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            bottom: -20,
          }}
          animate={{
            y: [0, -1200],
            opacity: [0, 0.8, 0],
            rotate: [0, 360] // tiny spinning effect
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
