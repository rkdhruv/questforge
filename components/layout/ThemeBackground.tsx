"use client";

import { useThemeStore } from "@/stores/useThemeStore";
import { motion } from "framer-motion";

function WildWestBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Desert gradient sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a05] via-[#1a1207] to-[#0f0a03]" />

      {/* Sun glow */}
      <div className="absolute top-16 right-[15%] w-32 h-32 rounded-full bg-[#d4a053]/20 blur-3xl" />

      {/* Desert ground */}
      <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-[#3a2810]/80 to-transparent" />

      {/* Distant mesa silhouettes */}
      <svg className="absolute bottom-[25vh] left-0 right-0 w-full opacity-20" viewBox="0 0 1440 200" preserveAspectRatio="none">
        <path d="M0,200 L0,120 L100,120 L150,60 L200,60 L250,100 L400,100 L420,50 L480,50 L500,90 L600,90 L650,40 L720,40 L750,80 L900,80 L950,30 L1020,30 L1050,70 L1200,70 L1250,45 L1300,45 L1350,100 L1440,100 L1440,200 Z" fill="#4a3820" />
      </svg>

      {/* Floating dust particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#d4a053]/30"
          style={{
            left: `${10 + i * 12}%`,
            top: `${40 + (i % 3) * 20}%`,
          }}
          animate={{
            x: [0, 30, -10, 0],
            y: [0, -20, -40, 0],
            opacity: [0, 0.6, 0.3, 0],
          }}
          transition={{
            duration: 6 + i * 0.8,
            repeat: Infinity,
            delay: i * 1.2,
          }}
        />
      ))}

      {/* Tumbleweed-like dots rolling */}
      <motion.div
        className="absolute bottom-[28vh] w-3 h-3 rounded-full border border-[#8b5e34]/40"
        animate={{ x: [-100, 1500], rotate: [0, 720] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[32vh] w-2 h-2 rounded-full border border-[#8b5e34]/30"
        animate={{ x: [-50, 1500], rotate: [0, 540] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 8 }}
      />

      {/* Stars in sky */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-0.5 h-0.5 rounded-full bg-[#f5e6cc]/40"
          style={{
            left: `${5 + i * 8}%`,
            top: `${5 + (i * 7) % 25}%`,
          }}
          animate={{ opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}

function IsekaisBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dark magical gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c1a] via-[#0d0f1a] to-[#12082a]" />

      {/* Auroral glow */}
      <div className="absolute top-0 left-[20%] w-[60%] h-[40vh] bg-gradient-to-b from-[#7c5cbf]/10 via-[#3d5a99]/5 to-transparent blur-3xl" />

      {/* Moon */}
      <div className="absolute top-12 right-[12%] w-16 h-16 rounded-full bg-[#e8e4f0]/10 shadow-[0_0_40px_10px_rgba(124,92,191,0.15)]" />

      {/* Floating magic particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + (i % 3) * 2,
            height: 2 + (i % 3) * 2,
            left: `${5 + i * 6.5}%`,
            top: `${20 + (i * 13) % 60}%`,
            background: i % 3 === 0 ? "#7c5cbf" : i % 3 === 1 ? "#e8b830" : "#3d5a99",
          }}
          animate={{
            y: [0, -40, -80, 0],
            x: [0, 10, -10, 0],
            opacity: [0, 0.7, 0.4, 0],
            scale: [0.5, 1, 0.8, 0.5],
          }}
          transition={{
            duration: 5 + i * 0.6,
            repeat: Infinity,
            delay: i * 0.8,
          }}
        />
      ))}

      {/* Mystical ground fog */}
      <div className="absolute bottom-0 left-0 right-0 h-[20vh] bg-gradient-to-t from-[#7c5cbf]/5 to-transparent" />

      {/* Distant floating islands silhouette */}
      <motion.div
        className="absolute top-[25%] left-[10%] w-24 h-8 bg-[#2a2d50]/60 rounded-full blur-sm"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[18%] right-[20%] w-16 h-6 bg-[#2a2d50]/40 rounded-full blur-sm"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full bg-[#e8e4f0]/30"
          style={{
            width: 1 + (i % 2),
            height: 1 + (i % 2),
            left: `${3 + i * 4.8}%`,
            top: `${3 + (i * 11) % 35}%`,
          }}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </div>
  );
}

function CyberpunkBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Dark city gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a12] to-[#0a0510]" />

      {/* Neon glow strips */}
      <div className="absolute top-0 left-[30%] w-px h-full bg-gradient-to-b from-[#00f0ff]/20 via-transparent to-[#ff2d75]/10" />
      <div className="absolute top-0 right-[25%] w-px h-full bg-gradient-to-b from-transparent via-[#b026ff]/15 to-transparent" />

      {/* City skyline glow */}
      <div className="absolute bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-[#00f0ff]/5 via-[#b026ff]/3 to-transparent" />

      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-[#00f0ff]/10"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Grid floor effect */}
      <div className="absolute bottom-0 left-0 right-0 h-[35vh] opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 40px",
          transform: "perspective(500px) rotateX(60deg)",
          transformOrigin: "bottom",
        }}
      />

      {/* Floating data particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-[8px] font-mono"
          style={{
            left: `${8 + i * 7.5}%`,
            top: `${15 + (i * 17) % 55}%`,
            color: i % 3 === 0 ? "#00f0ff" : i % 3 === 1 ? "#ff2d75" : "#b026ff",
          }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [0, -30, -60],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.7,
          }}
        >
          {i % 2 === 0 ? "01" : "10"}
        </motion.div>
      ))}

      {/* Neon accent blobs */}
      <div className="absolute top-[20%] left-[5%] w-48 h-48 rounded-full bg-[#00f0ff]/5 blur-3xl" />
      <div className="absolute top-[50%] right-[5%] w-36 h-36 rounded-full bg-[#ff2d75]/5 blur-3xl" />
      <div className="absolute bottom-[20%] left-[40%] w-40 h-40 rounded-full bg-[#b026ff]/5 blur-3xl" />
    </div>
  );
}

function MinimalBg() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#09090b]" />

      {/* Subtle gradient orb */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#a78bfa]/[0.03] blur-3xl" />

      {/* Very subtle dot grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#a78bfa 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}

const backgrounds: Record<string, () => React.JSX.Element> = {
  "wild-west": WildWestBg,
  isekai: IsekaisBg,
  cyberpunk: CyberpunkBg,
  minimal: MinimalBg,
};

export default function ThemeBackground() {
  const themeId = useThemeStore((s) => s.themeId);
  const Bg = backgrounds[themeId] ?? MinimalBg;
  return <Bg />;
}
