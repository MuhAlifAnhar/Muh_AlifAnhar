"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

// ============================================
// 1. WALKING NPCs - Characters strolling across
// ============================================
const npcTypes = [
  { emoji: "🧙", name: "Mage" },
  { emoji: "🗡️", name: "Warrior" },
  { emoji: "🏹", name: "Archer" },
  { emoji: "🛡️", name: "Knight" },
  { emoji: "🐉", name: "Dragon" },
  { emoji: "💀", name: "Skeleton" },
  { emoji: "🧝", name: "Elf" },
  { emoji: "🦊", name: "Fox Spirit" },
];

interface NPC {
  id: number;
  typeIdx: number;
  y: number;
  duration: number;
  delay: number;
  direction: "left" | "right";
}

// ============================================
// 2. BATTLE SCENES - Two characters fighting
// ============================================
interface Battle {
  id: number;
  x: number;
  y: number;
  attacker: string;
  defender: string;
  startTime: number;
}

// ============================================
// 3. FLOATING ITEMS - Loot drops floating up
// ============================================
const lootItems = ["⚔️", "🔮", "💎", "🗝️", "📜", "🧪", "✨", "🌟", "⭐", "💰"];

interface LootDrop {
  id: number;
  emoji: string;
  x: number;
  duration: number;
  delay: number;
}

export default function GameWorldOverlay() {
  const [npcs, setNpcs] = useState<NPC[]>([]);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [loot, setLoot] = useState<LootDrop[]>([]);

  // Generate walking NPCs
  useEffect(() => {
    const chars: NPC[] = Array.from({ length: 5 }).map((_, i) => ({
      id: i,
      typeIdx: Math.floor(Math.random() * npcTypes.length),
      y: 20 + Math.random() * 60,
      duration: 20 + Math.random() * 15,
      delay: Math.random() * 8,
      direction: Math.random() > 0.5 ? "left" : "right",
    }));
    setNpcs(chars);
  }, []);

  // Generate floating loot
  useEffect(() => {
    const items: LootDrop[] = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      emoji: lootItems[Math.floor(Math.random() * lootItems.length)],
      x: Math.random() * 100,
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 8,
    }));
    setLoot(items);
  }, []);

  // Spawn random battle scenes
  const spawnBattle = useCallback(() => {
    const attackerIdx = Math.floor(Math.random() * npcTypes.length);
    let defenderIdx = Math.floor(Math.random() * npcTypes.length);
    while (defenderIdx === attackerIdx) {
      defenderIdx = Math.floor(Math.random() * npcTypes.length);
    }

    const newBattle: Battle = {
      id: Date.now(),
      x: 10 + Math.random() * 80,
      y: 20 + Math.random() * 60,
      attacker: npcTypes[attackerIdx].emoji,
      defender: npcTypes[defenderIdx].emoji,
      startTime: Date.now(),
    };

    setBattles((prev) => [...prev, newBattle]);

    // Remove battle after animation
    setTimeout(() => {
      setBattles((prev) => prev.filter((b) => b.id !== newBattle.id));
    }, 4000);
  }, []);

  useEffect(() => {
    // Spawn a battle every 6-12 seconds
    const spawnInterval = setInterval(() => {
      spawnBattle();
    }, 6000 + Math.random() * 6000);

    // Spawn first battle after 3 seconds
    const initialTimeout = setTimeout(spawnBattle, 3000);

    return () => {
      clearInterval(spawnInterval);
      clearTimeout(initialTimeout);
    };
  }, [spawnBattle]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">

      {/* ===== FLOATING LOOT PARTICLES ===== */}
      {loot.map((item) => (
        <motion.div
          key={`loot-${item.id}`}
          className="absolute text-lg md:text-xl opacity-30"
          style={{ left: `${item.x}%`, bottom: -30 }}
          animate={{
            y: [0, -1500],
            opacity: [0, 0.4, 0.4, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "linear",
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      {/* ===== WALKING NPCs ===== */}
      {npcs.map((npc) => {
        const ct = npcTypes[npc.typeIdx];
        const startX = npc.direction === "left" ? "110vw" : "-10vw";
        const endX = npc.direction === "left" ? "-10vw" : "110vw";

        return (
          <motion.div
            key={`npc-${npc.id}`}
            className="absolute flex flex-col items-center"
            style={{ top: `${npc.y}%` }}
            initial={{ x: startX, opacity: 0 }}
            animate={{
              x: [startX, endX],
              opacity: [0, 0.5, 0.5, 0],
            }}
            transition={{
              duration: npc.duration,
              repeat: Infinity,
              delay: npc.delay,
              ease: "linear",
            }}
          >
            {/* NPC with bobbing walk animation */}
            <motion.div
              className="text-2xl md:text-3xl drop-shadow-lg"
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
              style={{
                transform: npc.direction === "right" ? "scaleX(-1)" : "scaleX(1)",
              }}
            >
              {ct.emoji}
            </motion.div>

            {/* Shadow */}
            <motion.div
              className="w-5 h-1.5 bg-black/30 rounded-full blur-[1px] mt-0.5"
              animate={{ scaleX: [0.7, 1.3, 0.7] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        );
      })}

      {/* ===== BATTLE SCENES ===== */}
      {battles.map((battle) => (
        <motion.div
          key={`battle-${battle.id}`}
          className="absolute flex flex-col items-center"
          style={{ left: `${battle.x}%`, top: `${battle.y}%` }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.6, 0.6, 0], scale: [0.5, 1, 1, 0.5] }}
          transition={{ duration: 4 }}
        >
            {/* Battle scene */}
            <div className="flex items-center gap-1">
              {/* Attacker lunging */}
              <motion.div
                className="text-2xl md:text-3xl"
                animate={{ x: [0, 12, 0, 12, 0], rotate: [0, 10, -10, 10, 0] }}
                transition={{ duration: 0.6, repeat: 5, ease: "easeInOut" }}
              >
                {battle.attacker}
              </motion.div>

              {/* Clash effects */}
              <motion.div
                className="flex flex-col items-center"
                animate={{ scale: [0.8, 1.5, 0.8], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 0.3, repeat: 10, ease: "easeInOut" }}
              >
                <span className="text-yellow-400 text-lg font-rpg drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]">⚡</span>
              </motion.div>

              {/* Defender recoiling */}
              <motion.div
                className="text-2xl md:text-3xl"
                style={{ transform: "scaleX(-1)" }}
                animate={{ x: [0, -8, 0, -8, 0], rotate: [0, -15, 5, -15, 0] }}
                transition={{ duration: 0.6, repeat: 5, ease: "easeInOut" }}
              >
                {battle.defender}
              </motion.div>
            </div>

            {/* Damage numbers floating up */}
            <motion.div
              className="text-xs font-rpg text-red-400 drop-shadow-[0_0_4px_rgba(248,113,113,0.8)]"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: [1, 1, 0], y: [0, -25, -40] }}
              transition={{ duration: 2, delay: 0.5 }}
            >
              -{Math.floor(50 + Math.random() * 200)} HP
            </motion.div>

            {/* "COMBO!" text */}
            <motion.div
              className="text-[10px] font-rpg text-yellow-300 drop-shadow-[0_0_4px_rgba(253,224,71,0.8)]"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0, 1.5, 1.2, 0] }}
              transition={{ duration: 1.5, delay: 1.5 }}
            >
              COMBO!
            </motion.div>
          </motion.div>
      ))}
    </div>
  );
}
