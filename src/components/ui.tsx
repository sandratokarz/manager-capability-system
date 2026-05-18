"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { motion } from "framer-motion";

/* ===== FADE-IN WRAPPER ===== */
export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ===== BACK NAVIGATION ===== */
export function BackNav({
  href,
  label,
  variant = "dark",
}: {
  href: string;
  label: string;
  variant?: "dark" | "light";
}) {
  const styles =
    variant === "dark"
      ? "bg-white/[0.06] border-[var(--dark-border)] text-[var(--dark-muted)] hover:bg-white/10 hover:text-[var(--dark-text)]"
      : "bg-black/[0.04] border-[var(--light-border)] text-[var(--light-muted)] hover:bg-black/[0.08] hover:text-[var(--light-text)]";

  return (
    <Link
      href={href}
      className={`fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border transition-all duration-300 ${styles}`}
    >
      <span className="text-base">‹</span> {label}
    </Link>
  );
}

/* ===== BADGE ===== */
export function Badge({
  children,
  color = "accent",
  dot = false,
}: {
  children: ReactNode;
  color?: "accent" | "coral" | "warm" | "purple";
  dot?: boolean;
}) {
  const colorMap = {
    accent: {
      bg: "var(--accent-dim)",
      border: "rgba(196,245,74,0.2)",
      text: "var(--accent)",
      dotBg: "var(--accent)",
    },
    coral: {
      bg: "rgba(232,116,97,0.08)",
      border: "rgba(232,116,97,0.15)",
      text: "var(--coral)",
      dotBg: "var(--coral)",
    },
    warm: {
      bg: "rgba(240,197,91,0.08)",
      border: "rgba(240,197,91,0.2)",
      text: "var(--warm)",
      dotBg: "var(--warm)",
    },
    purple: {
      bg: "rgba(155,122,255,0.08)",
      border: "rgba(155,122,255,0.2)",
      text: "var(--purple)",
      dotBg: "var(--purple)",
    },
  };

  const c = colorMap[color];

  return (
    <span
      className="inline-flex items-center gap-2 px-[18px] py-2 rounded-full text-xs tracking-wide"
      style={{
        fontFamily: "var(--font-mono)",
        background: c.bg,
        border: `1px solid ${c.border}`,
        color: c.text,
      }}
    >
      {dot && (
        <span
          className="w-[6px] h-[6px] rounded-full"
          style={{ background: c.dotBg, animation: "pulseDot 2s ease infinite" }}
        />
      )}
      {children}
    </span>
  );
}

/* ===== SECTION LABEL ===== */
export function SectionLabel({
  children,
  color = "muted",
  icon,
}: {
  children: ReactNode;
  color?: "coral" | "teal" | "blue" | "warm" | "accent" | "muted";
  icon?: ReactNode;
}) {
  const colorMap: Record<string, string> = {
    coral: "var(--coral)",
    teal: "var(--teal)",
    blue: "var(--blue)",
    warm: "var(--warm)",
    accent: "var(--accent)",
    muted: "var(--light-muted)",
  };

  return (
    <div
      className="flex items-center gap-2 mb-5 text-[11px] uppercase tracking-widest"
      style={{ fontFamily: "var(--font-mono)", color: colorMap[color] }}
    >
      {icon}
      {children}
    </div>
  );
}

/* ===== CARD ===== */
export function Card({
  children,
  accent,
  className = "",
  padding = "p-8",
}: {
  children: ReactNode;
  accent?: "coral" | "blue" | "teal" | "warm" | "purple";
  className?: string;
  padding?: string;
}) {
  const accentMap: Record<string, string> = {
    coral: "var(--coral)",
    blue: "var(--blue)",
    teal: "var(--teal)",
    warm: "var(--warm)",
    purple: "var(--purple)",
  };

  return (
    <div
      className={`bg-[var(--light-surface)] border border-[var(--light-border)] rounded-2xl ${padding} relative overflow-hidden transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      {accent && (
        <div
          className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
          style={{ background: accentMap[accent] }}
        />
      )}
      {children}
    </div>
  );
}

/* ===== STATUS DOT ===== */
export function StatusDot({ color = "var(--coral)" }: { color?: string }) {
  return (
    <span
      className="w-[7px] h-[7px] rounded-full inline-block"
      style={{ background: color, animation: "pulseDot 2s ease infinite" }}
    />
  );
}

/* ===== FOOTER ===== */
export function Footer({ variant = "light" }: { variant?: "light" | "dark" }) {
  const bg = variant === "light" ? "var(--light)" : "var(--dark)";
  const border = variant === "light" ? "var(--light-border)" : "var(--dark-border)";
  const text = variant === "light" ? "var(--light-muted)" : "var(--dark-muted)";

  return (
    <div
      className="py-10 px-6 text-center"
      style={{ background: bg, borderTop: `1px solid ${border}` }}
    >
      <p className="text-[13px] font-light" style={{ color: text }}>
        Designed by{" "}
        <span className="font-medium" style={{ color: variant === "light" ? "var(--light-text)" : "var(--dark-text)" }}>
          Sandra Tokarz
        </span>{" "}
        · Application artifact for Anthropic, Talent Development & Enablement
      </p>
    </div>
  );
}
