"use client";

import Link from "next/link";
import { FadeIn, BackNav, Card, Footer } from "@/components/ui";
import { Moment } from "@/lib/moments";

export default function DispatchContent({ moment: m }: { moment: Moment }) {
  return (
    <main>
      <BackNav href="/dispatch" label="Back to library" variant="light" />

      {/* Hero */}
      <section className="px-6 pt-24 pb-16" style={{ background: "var(--light)" }}>
        <div className="max-w-[720px] mx-auto">
          <div className="flex items-center gap-2 mb-6 text-[11px] uppercase tracking-wider"
               style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
            <Link href="/dispatch" className="hover:text-[var(--light-text)] transition-colors">Moment Library</Link>
            <span style={{ color: "var(--light-border)" }}>›</span>
            <span>Moment {m.number}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wide mb-5"
                style={{ fontFamily: "var(--font-mono)", background: "rgba(232,116,97,0.08)", border: "1px solid rgba(232,116,97,0.15)", color: "var(--coral)" }}>
            <span className="w-[7px] h-[7px] rounded-full" style={{ background: "var(--coral)", animation: "pulseDot 2s ease infinite" }} />
            {m.number === "01" ? "Active Moment" : `Moment ${m.number}`}
          </span>

          <h1 className="text-[clamp(32px,5vw,48px)] font-normal leading-[1.15] mb-4"
              style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
            {m.title}
          </h1>

          <div className="flex gap-6 flex-wrap text-[13px] font-light" style={{ color: "var(--light-muted)" }}>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              {m.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Sourced from {m.sourceCount} Anthropic managers
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              Last updated May 2026
            </span>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="px-6 pb-20" style={{ background: "var(--light)" }}>
        <div className="max-w-[720px] mx-auto flex flex-col gap-10">

          {/* Diagnosis */}
          <FadeIn>
            <Card padding="p-9">
              <div className="flex items-center gap-2 mb-5 text-[11px] uppercase tracking-widest"
                   style={{ fontFamily: "var(--font-mono)", color: "var(--coral)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v.01"/><path d="M12 8v4"/></svg>
                Diagnosis
              </div>
              <h3 className="text-[22px] font-normal mb-3.5" style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
                {m.diagnosisTitle}
              </h3>
              <p className="text-[15px] font-light leading-[1.7]" style={{ color: "var(--light-muted)" }}>{m.diagnosisP1}</p>
              <p className="text-[15px] font-light leading-[1.7] mt-3.5" style={{ color: "var(--light-muted)" }}>{m.diagnosisP2}</p>
              <div className="mt-5 p-5 rounded-r-[10px] text-[15px] italic leading-relaxed"
                   style={{ fontFamily: "var(--font-serif)", background: "#faf8f5", borderLeft: "3px solid var(--coral)", color: "var(--light-text)" }}>
                &ldquo;{m.quote}&rdquo;
                <br />
                <span className="not-italic text-[13px]" style={{ color: "var(--light-muted)" }}>{m.quoteAuthor}</span>
              </div>
            </Card>
          </FadeIn>

          {/* Intervention */}
          <FadeIn>
            <Card padding="p-9">
              <div className="flex items-center gap-2 mb-5 text-[11px] uppercase tracking-widest"
                   style={{ fontFamily: "var(--font-mono)", color: "var(--teal)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94L6.73 20.15a2.12 2.12 0 01-3-3l6.73-6.73a6 6 0 017.94-7.94L14.7 6.3z"/>
                </svg>
                Intervention
              </div>
              <h3 className="text-[22px] font-normal mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
                How to navigate this
              </h3>
              <div className="flex flex-col gap-4">
                {m.steps.map((s) => (
                  <div key={s.num} className="grid grid-cols-[40px_1fr] gap-4 items-start">
                    <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-sm font-medium"
                         style={{ fontFamily: "var(--font-mono)", background: s.color, color: s.textColor }}>
                      {s.num}
                    </div>
                    <div>
                      <h4 className="text-[15px] font-semibold mb-1" style={{ color: "var(--light-text)" }}>{s.title}</h4>
                      <p className="text-sm font-light leading-relaxed" style={{ color: "var(--light-muted)" }}>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeIn>

          {/* What good looks like */}
          <FadeIn>
            <Card padding="p-9">
              <div className="flex items-center gap-2 mb-5 text-[11px] uppercase tracking-widest"
                   style={{ fontFamily: "var(--font-mono)", color: "var(--blue)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                What Good Looks Like
              </div>
              <h3 className="text-[22px] font-normal mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
                The difference between good and common
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl text-sm font-light leading-relaxed"
                     style={{ background: "rgba(91,196,184,0.06)", border: "1px solid rgba(91,196,184,0.15)", color: "var(--light-text)" }}>
                  <span className="block text-[10px] uppercase tracking-widest mb-2.5" style={{ fontFamily: "var(--font-mono)", color: "var(--teal)" }}>
                    What good looks like
                  </span>
                  {m.pattern.good}
                </div>
                <div className="p-5 rounded-xl text-sm font-light leading-relaxed"
                     style={{ background: "rgba(232,116,97,0.04)", border: "1px solid rgba(232,116,97,0.12)", color: "var(--light-text)" }}>
                  <span className="block text-[10px] uppercase tracking-widest mb-2.5" style={{ fontFamily: "var(--font-mono)", color: "var(--coral)" }}>
                    What usually happens
                  </span>
                  {m.pattern.common}
                </div>
              </div>
            </Card>
          </FadeIn>

          {/* Source */}
          <FadeIn>
            <div className="p-5 rounded-xl flex items-center gap-3.5" style={{ background: "var(--dark)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
                   style={{ background: "linear-gradient(135deg, var(--blue), var(--purple))" }}>
                {m.source.initials}
              </div>
              <div className="text-[13px] font-light leading-relaxed" style={{ color: "var(--dark-muted)" }}>
                <strong className="font-medium" style={{ color: "var(--dark-text)" }}>{m.source.text}</strong><br />
                {m.source.detail}
              </div>
            </div>
          </FadeIn>

        </div>
      </section>

      <Footer variant="light" />
    </main>
  );
}
