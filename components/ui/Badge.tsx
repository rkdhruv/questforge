"use client";

import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "success" | "warning" | "accent";
  className?: string;
}

const variants = {
  default: "bg-surface border-border text-text-secondary",
  success: "bg-success/20 border-success/30 text-success",
  warning: "bg-warning/20 border-warning/30 text-warning",
  accent: "bg-accent/20 border-accent/30 text-accent",
};

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
