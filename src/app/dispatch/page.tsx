"use client";

import { FadeIn, BackNav, Card, Footer } from "@/components/ui";

const steps = [
  { num: "01", color: "rgba(232,116,97,0.08)", textColor: "var(--coral)", title: "Name the gap, not the person", desc: 'Frame it as the distance between what\'s needed and what\'s happening, not as a character assessment. "The pull requests over the last three weeks haven\'t met our review bar" is specific. "You\'re not performing" is a judgment.' },
  { num: "02", color: "rgba(91,196,184,0.08)", textColor: "var(--teal)", title: "Say the uncomfortable thing in the first 90 seconds", desc: "Don't build up to it. Don't start with small talk or sandwich it in compliments. Open with what's true. The person already senses something is off. Delaying confirmation erodes trust." },
  { num: "03", color: "rgba(107,140,255,0.08)", textColor: "var(--blue)", title: "Hold silence after you say it", desc: "The instinct will be to fill the space, qualify, soften. Don't. Let them process. Let them respond. The silence is where the real conversation begins." },
  { num: "04", color: "rgba(232,116,97,0.08)", textColor: "var(--coral)", title: "Close with a shared plan, not a lecture", desc: "Ask them what support they need. Agree on what changes in the next two weeks. Write it down together. Follow up exactly when you said you would." },
];

export default function Dispatch() {
  return (
    <main>
      <BackNav href="/" label="Back to dashboard" variant="light" />

      {/* Hero */}
      <section className="px-6 pt-24 pb-16" style={{ background: "var(--light)" }}>
        <div className="max-w-[720px] mx-auto">
          <div className="flex items-center gap-2 mb-6 text-[11px] uppercase tracking-wider"
               style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
            <span>Moment Library</span>
            <span style={{ color: "var(--light-border)" }}>›</span>
            <span>Moment 01</span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wide mb-5"
                style={{ fontFamily: "var(--font-mono)", background: "rgba(232,116,97,0.08)", border: "1px solid rgba(232,116,97,0.15)", color: "var(--coral)" }}>
            <span className="w-[7px] h-[7px] rounded-full" style={{ background: "var(--coral)", animation: "pulseDot 2s ease infinite" }} />
            Active Moment
          </span>

          <h1 className="text-[clamp(32px,5vw,48px)] font-normal leading-[1.15] mb-4"
              style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
            First hard feedback conversation
          </h1>

          <div className="flex gap-6 flex-wrap text-[13px] font-light" style={{ color: "var(--light-muted)" }}>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
              3 min read
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Sourced from 6 Anthropic managers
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
                What&apos;s actually happening
              </h3>
              <p className="text-[15px] font-light leading-[1.7]" style={{ color: "var(--light-muted)" }}>
                You&apos;ve noticed a gap between what someone on your team is delivering and what the role requires. You may have mentioned it indirectly, adjusted around it, or hoped it would self correct. It hasn&apos;t. The conversation you need to have is the one you&apos;ve been postponing.
              </p>
              <p className="text-[15px] font-light leading-[1.7] mt-3.5" style={{ color: "var(--light-muted)" }}>
                This is the most common moment where first time managers stall. Not because they don&apos;t see the problem, but because they don&apos;t trust themselves to hold the conversation without damaging the relationship.
              </p>
              <div className="mt-5 p-5 rounded-r-[10px] text-[15px] italic leading-relaxed"
                   style={{ fontFamily: "var(--font-serif)", background: "#faf8f5", borderLeft: "3px solid var(--coral)", color: "var(--light-text)" }}>
                &quot;I kept telling myself it would get better on its own. It didn&apos;t. The delay made everything harder.&quot;
                <br />
                <span className="not-italic text-[13px]" style={{ color: "var(--light-muted)" }}>
                  Engineering Manager, Anthropic · 8 months tenure
                </span>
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
                {steps.map((s) => (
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
                  The person leaves knowing exactly what needs to change, by when, and what help is available. They feel respected. They may not feel good, but they feel clear. You follow up within a week, not when it&apos;s convenient.
                </div>
                <div className="p-5 rounded-xl text-sm font-light leading-relaxed"
                     style={{ background: "rgba(232,116,97,0.04)", border: "1px solid rgba(232,116,97,0.12)", color: "var(--light-text)" }}>
                  <span className="block text-[10px] uppercase tracking-widest mb-2.5" style={{ fontFamily: "var(--font-mono)", color: "var(--coral)" }}>
                    What usually happens
                  </span>
                  The manager hints at the issue without stating it directly. The person leaves confused about whether it was serious. No timeline is set. The follow up drifts. The problem compounds. The next conversation is even harder.
                </div>
              </div>
            </Card>
          </FadeIn>

          {/* Source */}
          <FadeIn>
            <div className="p-5 rounded-xl flex items-center gap-3.5" style={{ background: "var(--dark)" }}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
                   style={{ background: "linear-gradient(135deg, var(--blue), var(--purple))" }}>
                AT
              </div>
              <div className="text-[13px] font-light leading-relaxed" style={{ color: "var(--dark-muted)" }}>
                <strong className="font-medium" style={{ color: "var(--dark-text)" }}>Built from internal interviews</strong><br />
                This dispatch was developed from structured conversations with six managers across Alignment Research, Policy, and Engineering who navigated this moment in their first year. Not vendor content.
              </div>
            </div>
          </FadeIn>

        </div>
      </section>

      <Footer variant="light" />
    </main>
  );
}
