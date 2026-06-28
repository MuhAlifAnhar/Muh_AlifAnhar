"use client";

import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";

export default function Footer() {
  const socials = [
    { icon: <FaGithub />, link: "https://github.com/muhalifanhar", color: "hover:text-white" },
    { icon: <FaLinkedin />, link: "https://id.linkedin.com/in/muh-alif-anhar-634bb1270", color: "hover:text-blue-500" },
    { icon: <FaTwitter />, link: "https://twitter.com/crwnleaf", color: "hover:text-sky-400" },
    { icon: <FaInstagram />, link: "https://instagram.com/itsalifanhar", color: "hover:text-pink-500" },
    { icon: <FaFacebook />, link: "https://www.facebook.com/share/1EZaMUn2Kc/", color: "hover:text-blue-600" },
    { icon: <FaTiktok />, link: "https://tiktok.com/@hadehleaf", color: "hover:text-white" },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h3 className="font-rpg text-green-400 text-sm mb-8 text-glow-green">
          &gt; THE PLAYER'S NETWORK
        </h3>
        
        <div className="flex gap-6 mb-8">
          {socials.map((social, i) => (
            <a 
              key={i}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-2xl text-slate-500 transition-all duration-300 transform hover:scale-125 ${social.color}`}
            >
              {social.icon}
            </a>
          ))}
        </div>
        
        <p className="font-mono text-xs text-slate-500 text-center">
          &copy; {new Date().getFullYear()} Muh. Alif Anhar<br/>
        </p>
      </div>
    </footer>
  );
}
