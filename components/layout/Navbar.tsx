"use client";

import Link from "next/link";
import ThemeSwitcher from "./ThemeSwitcher";
import { useThemeStore } from "@/stores/useThemeStore";
import { getVocab } from "@/lib/themeConfigs";

export default function Navbar() {
  const themeId = useThemeStore((s) => s.themeId);

  return (
    <nav className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-primary tracking-tight">
          QuestForge
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            {getVocab(themeId, "dashboard")}
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
}
