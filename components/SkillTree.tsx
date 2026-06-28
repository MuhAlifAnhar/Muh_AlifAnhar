"use client";

import { motion } from "framer-motion";
import { FaUser, FaUserNinja, FaUserSecret, FaUserAstronaut, FaUserTie, FaUserShield } from "react-icons/fa6";

const skills = [
  { id: "core", title: "Web Dev 101", x: 50, y: 15, color: "bg-slate-700", Icon: FaUser, level: "Lv. 1" },
  { id: "frontend", title: "Frontend Mastery", x: 20, y: 40, color: "bg-blue-600", Icon: FaUserNinja, level: "Lv. 15" },
  { id: "backend", title: "Backend Wizardry", x: 80, y: 40, color: "bg-green-600", Icon: FaUserSecret, level: "Lv. 25" },
  { id: "react", title: "Advanced React", x: 20, y: 65, color: "bg-cyan-500", Icon: FaUserAstronaut, level: "Lv. 50" },
  { id: "entrepreneur", title: "Tech Entrepreneurship", x: 80, y: 65, color: "bg-fuchsia-600", Icon: FaUserTie, level: "Lv. 75" },
  { id: "fullstack", title: "Full-Stack Architect", x: 50, y: 85, color: "bg-yellow-500", Icon: FaUserShield, level: "Lv. 100" },
];

const connections = [
  { from: "core", to: "frontend" },
  { from: "core", to: "backend" },
  { from: "frontend", to: "react" },
  { from: "backend", to: "entrepreneur" },
  { from: "react", to: "fullstack" },
  { from: "entrepreneur", to: "fullstack" },
];

export default function SkillTree() {
  return (
    <div className="relative w-full h-[600px] md:h-[650px] bg-slate-900 border-2 border-slate-700 rounded-lg overflow-hidden p-4">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(#4ade80_1px,transparent_1px),linear-gradient(90deg,#4ade80_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      {/* Connections (SVG Lines) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {connections.map((conn, i) => {
          const fromNode = skills.find((s) => s.id === conn.from);
          const toNode = skills.find((s) => s.id === conn.to);
          
          if (!fromNode || !toNode) return null;

          return (
            <motion.line
              key={i}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="#4ade80"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: i * 0.3 }}
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {skills.map((skill, i) => (
        <motion.div
          key={skill.id}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.2 }}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center z-10 cursor-pointer group`}
          style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
        >
          <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-slate-800 ${skill.color} flex items-center justify-center shadow-lg group-hover:shadow-[0_0_20px_rgba(74,222,128,0.6)] transition-all relative`}>
            <skill.Icon className="text-2xl md:text-3xl text-white drop-shadow-md" />
          </div>
          <div className="mt-2 text-center flex flex-col items-center gap-1">
            <span className="text-[10px] text-yellow-400 font-rpg drop-shadow-md">{skill.level}</span>
            <span className="bg-slate-800 text-slate-200 text-[10px] md:text-xs font-rpg px-2 py-1 rounded border border-slate-700 whitespace-nowrap">
              {skill.title}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
