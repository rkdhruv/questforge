"use client";

import { useThemeStore } from "@/stores/useThemeStore";
import { themeList } from "@/lib/themeConfigs";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ThemeSwitcher() {
  const { themeId, setTheme } = useThemeStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="px-3 py-1.5 bg-surface border border-border rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors cursor-pointer"
      >
        {themeList.find((t) => t.id === themeId)?.emoji}{" "}
        {themeList.find((t) => t.id === themeId)?.name}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-full mt-2 w-56 bg-surface border border-border rounded-xl overflow-hidden shadow-xl z-50"
          >
            {themeList.map((theme) => (
              <button
                key={theme.id}
                onClick={() => {
                  setTheme(theme.id);
                  setOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-sm hover:bg-surface-hover transition-colors cursor-pointer flex items-center gap-3 ${
                  themeId === theme.id ? "text-primary" : "text-text-secondary"
                }`}
              >
                <span className="text-lg">{theme.emoji}</span>
                <div>
                  <div className="font-medium">{theme.name}</div>
                  <div className="text-xs text-text-muted">{theme.description}</div>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
