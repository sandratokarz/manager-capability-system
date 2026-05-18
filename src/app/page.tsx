"use client";

import Link from "next/link";
import { FadeIn, Badge, Card, StatusDot, Footer } from "@/components/ui";

export default function Home() {
  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 py-16 relative overflow-hidden"
               style={{ background: "var(--dark)" }}>
        {/* Glow */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none"
             style={{ background: "radial-gradient(circle, rgba(196,245,74,0.06) 0%, transparent 70%)" }} />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider mb-10 animate-[fadeUp_0.8s_ease_0.2s_forwards] opacity-0"
             style={{ border: "1px solid var(--dark-border)", color: "var(--dark-muted)" }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)", animation: "pulseDot 2s ease infinite" }} />
          Sample Application Artifact
        </div>

        <h1 className="text-[clamp(42px,6vw,72px)] font-normal text-center leading-[1.1] max-w-[780px] animate-[fadeUp_0.8s_ease_0.4s_forwards] opacity-0"
            style={{ fontFamily: "var(--font-serif)", color: "var(--dark-text)" }}>
          What if manager development<br />felt like <em className="italic" style={{ color: "var(--accent)" }}>mission control</em>?
        </h1>

        <p className="text-[17px] text-center max-w-[520px] leading-relaxed mt-7 font-light animate-[fadeUp_0.8s_ease_0.6s_forwards] opacity-0"
           style={{ color: "var(--dark-muted)" }}>
          Not another LMS. A capability system that dispatches what managers need in the moments that matter, built from scratch for Anthropic's pace.
        </p>

        <div className="mt-12 flex gap-4 flex-wrap justify-center animate-[fadeUp_0.8s_ease_0.8s_forwards] opacity-0">
          <a href="#manager-view"
             className="px-8 py-3.5 rounded-lg text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(196,245,74,0.25)] cursor-pointer"
             style={{ background: "var(--accent)", color: "var(--dark)" }}>
            See the manager view
          </a>
          <a href="#philosophy"
             className="px-8 py-3.5 rounded-lg text-[15px] font-medium transition-all duration-300 hover:border-[var(--dark-text)] hover:text-[var(--dark-text)] cursor-pointer"
             style={{ background: "transparent", color: "var(--dark-muted)", border: "1px solid var(--dark-border)" }}>
            How it works
          </a>
          <Link href="/get-to-know-me"
                className="px-8 py-3.5 rounded-lg text-[15px] font-medium transition-all duration-300 hover:bg-[rgba(155,122,255,0.08)] cursor-pointer"
                style={{ color: "var(--purple)", border: "1px solid rgba(155,122,255,0.3)" }}>
            Get to know me ›
          </Link>
        </div>

        <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-[fadeUp_0.8s_ease_1s_forwards] opacity-0">
          <span className="text-[11px] uppercase tracking-widest" style={{ color: "var(--dark-muted)" }}>Scroll</span>
          <div className="w-px h-10" style={{ background: "linear-gradient(to bottom, var(--dark-muted), transparent)", animation: "scrollPulse 2s ease infinite" }} />
        </div>
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section id="philosophy"
               style={{ background: "var(--dark-surface)", borderTop: "1px solid var(--dark-border)", borderBottom: "1px solid var(--dark-border)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-[1100px] mx-auto px-6 py-14">
          {[
            { icon: "◈", title: "Moment Library", desc: "Eight moments that break managers. Dispatches, not courses, sourced from Anthropic's best." },
            { icon: "◉", title: "The Pulse", desc: "Three questions every Friday. 90 seconds. Feeds Monday's dispatch and a real time needs map." },
            { icon: "◎", title: "The Cohort", desc: "Six managers, same tenure, different teams. Biweekly. Real problems, not content delivery." },
            { icon: "◇", title: "Signal Board", desc: "Time to conversation. Confidence delta. Retention at 90 days. Outcomes, not completions." },
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1} className="text-center">
              <span className="text-2xl mb-3.5 block">{item.icon}</span>
              <h3 className="text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                {item.title}
              </h3>
              <p className="text-sm font-light leading-relaxed" style={{ color: "var(--dark-muted)" }}>
                {item.desc}
              </p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ===== TRANSITION ===== */}
      <section className="py-24 px-6 text-center"
               style={{ background: "linear-gradient(to bottom, var(--dark), var(--light))" }}>
        <Badge color="accent">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
          </svg>
          Claude Personalized Experience
        </Badge>
        <h2 className="text-[clamp(28px,4vw,44px)] font-normal max-w-[600px] mx-auto mt-8 mb-4 leading-tight"
            style={{ fontFamily: "var(--font-serif)", color: "var(--dark-text)" }}>
          Tuesday morning.<br />You just had a hard 1 on 1.
        </h2>
        <p className="text-[15px] max-w-[480px] mx-auto leading-relaxed" style={{ color: "var(--dark-muted)" }}>
          Here&apos;s what your system shows you. Nothing more, nothing less.
        </p>
      </section>

      {/* ===== MANAGER VIEW ===== */}
      <section id="manager-view" className="px-6 py-16 pb-20" style={{ background: "var(--light)", color: "var(--light-text)" }}>
        <div className="max-w-[920px] mx-auto">

          {/* Header */}
          <FadeIn className="flex items-start justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-[32px] font-normal" style={{ fontFamily: "var(--font-serif)" }}>
                Good morning, Jordan.
              </h2>
              <p className="text-[13px] font-light mt-1.5" style={{ color: "var(--light-muted)" }}>
                Tuesday, May 15 · Week 11 as manager
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wider" style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
                Since March 2026
              </p>
              <p className="text-sm font-medium mt-0.5">Alignment Research · 6 reports</p>
            </div>
          </FadeIn>

          {/* Active Moment */}
          <FadeIn>
            <Card accent="coral" padding="p-9" className="mb-6">
              <div className="flex items-center gap-1.5 mb-3.5 text-[11px] uppercase tracking-wider"
                   style={{ fontFamily: "var(--font-mono)", color: "var(--coral)" }}>
                <StatusDot color="var(--coral)" />
                Active Moment · Flagged from Friday&apos;s Pulse
              </div>
              <h3 className="text-2xl mb-2.5 leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
                First hard feedback conversation
              </h3>
              <p className="text-sm font-light leading-relaxed max-w-[600px]" style={{ color: "var(--light-muted)" }}>
                Someone on your team isn&apos;t meeting the bar and you haven&apos;t said it directly yet. This dispatch covers what to say, how to hold the room, and what most first time managers get wrong.
              </p>
              <Link href="/dispatch/first-hard-feedback"
                    className="inline-flex items-center gap-1.5 mt-5 px-5 py-2.5 rounded-lg text-[13px] font-medium text-white transition-all duration-200 hover:translate-x-1"
                    style={{ background: "#1a1a1c" }}>
                Open dispatch · 3 min read
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </Card>
          </FadeIn>

          {/* Grid: Cohort + Signal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <FadeIn delay={0.1}>
              <Card accent="blue">
                <p className="text-[11px] uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
                  Your Cohort
                </p>
                <h3 className="text-xl mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                  Cohort Cypress · Session 5
                </h3>
                <div className="flex mb-4">
                  {[
                    { initials: "JR", bg: "#6b8cff" },
                    { initials: "KL", bg: "#e87461" },
                    { initials: "AM", bg: "#5bc4b8" },
                    { initials: "TS", bg: "#f0c55b" },
                    { initials: "NW", bg: "#9b7aff" },
                    { initials: "You", bg: "#e87461", opacity: 0.5 },
                  ].map((a, i) => (
                    <div key={i}
                         className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[13px] font-semibold text-white border-2 border-[var(--light-surface)]"
                         style={{ background: a.bg, marginLeft: i > 0 ? "-6px" : 0, opacity: a.opacity || 1 }}>
                      {a.initials}
                    </div>
                  ))}
                </div>
                <p className="text-[13px] font-light leading-relaxed" style={{ color: "var(--light-muted)" }}>
                  Next session <strong className="font-medium text-[var(--light-text)]">Thursday, May 18</strong> · 10:00 AM PT
                </p>
                <div className="mt-3.5 p-3 px-4 rounded-[10px] text-[13px] italic font-light leading-relaxed"
                     style={{ background: "#f0f0ec", color: "var(--light-text)" }}>
                  KL posted: &quot;My senior engineer is doing everything through Claude and I can&apos;t tell if the work is actually theirs anymore. How are you handling this?&quot;
                </div>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card accent="teal">
                <p className="text-[11px] uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
                  Your Signal
                </p>
                <div className="mt-3">
                  <span className="text-5xl font-normal" style={{ fontFamily: "var(--font-serif)" }}>4.2</span>
                  <span className="text-sm font-light ml-1" style={{ color: "var(--light-muted)" }}>/ 5</span>
                  <p className="text-sm font-light mt-1.5" style={{ color: "var(--light-muted)" }}>
                    Confidence: giving direct feedback
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 mt-3 px-2.5 py-1 rounded-md text-xs font-medium"
                     style={{ background: "rgba(91,196,184,0.1)", color: "var(--teal)" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  </svg>
                  +1.4 since week 6
                </div>
                <div className="mt-5 flex items-end gap-1 h-12">
                  {[30, 35, 40, 50, 55, 58, 65, 72, 78, 84, 84].map((h, i) => (
                    <div key={i}
                         className="flex-1 rounded-sm"
                         style={{ height: `${h}%`, background: i >= 9 ? "var(--teal)" : "#e4e2dd" }} />
                  ))}
                </div>
              </Card>
            </FadeIn>
          </div>

          {/* Pulse */}
          <FadeIn delay={0.3}>
            <Card accent="warm" padding="p-9">
              <p className="text-[11px] uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--warm)" }}>
                Friday Pulse · Due in 3 days
              </p>
              <div className="p-[18px] px-5 rounded-xl text-[15px] leading-relaxed"
                   style={{ fontFamily: "var(--font-serif)", background: "#faf8f5", border: "1px solid #eae7e0", color: "var(--light-text)" }}>
                What decision are you currently avoiding?
              </div>
              <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
                <span className="text-xs font-light" style={{ color: "var(--light-muted)" }}>
                  Your answer shapes Monday&apos;s dispatch
                </span>
                <Link href="/pulse"
                      className="px-[18px] py-2 rounded-md text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(240,197,91,0.3)]"
                      style={{ background: "var(--warm)", color: "var(--dark)" }}>
                  Respond now
                </Link>
              </div>
            </Card>
          </FadeIn>

        </div>
      </section>

      <Footer variant="light" />
    </main>
  );
}
