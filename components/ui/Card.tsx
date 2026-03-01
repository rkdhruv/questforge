"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
}

export default function Card({ children, className = "", hoverable = false }: CardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { scale: 1.01, y: -2 } : undefined}
      className={`bg-surface/80 backdrop-blur-sm border border-border rounded-xl p-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}
