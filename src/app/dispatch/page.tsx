"use client";

import Link from "next/link";
import { FadeIn, BackNav, Footer } from "@/components/ui";
import { moments } from "@/lib/moments";

export default function MomentLibrary() {
  return (
    <main style={{ background: "var(--light)" }}>
      <BackNav href="/" label="Back to dashboard" variant="light" />

      <section className="px-6 pt-24 pb-8 text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-wider mb-6"
              style={{ fontFamily: "var(--font-mono)", background: "rgba(232,116,97,0.08)", border: "1px solid rgba(232,116,97,0.15)", color: "var(--coral)" }}>
          8 Moments
        </span>
        <h1 className="text-[clamp(32px,5vw,48px)] font-normal leading-[1.15] mb-4"
            style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
          The Moment Library
        </h1>
        <p className="text-base font-light max-w-[500px] mx-auto leading-relaxed" style={{ color: "var(--light-muted)" }}>
          Eight moments that define whether an Anthropic manager succeeds or fails. Not competencies. Not skills. Moments.
        </p>
      </section>

      <section className="max-w-[800px] mx-auto px-6 pb-20">
        <div className="flex flex-col gap-4">
          {moments.map((m, i) => (
            <FadeIn key={m.id} delay={i * 0.05}>
              <Link href={`/dispatch/${m.id}`}
                    className="block p-6 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
                    style={{ background: "var(--light-surface)", border: "1px solid var(--light-border)" }}>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-sm font-medium"
                       style={{ fontFamily: "var(--font-mono)", background: "rgba(232,116,97,0.08)", color: "var(--coral)" }}>
                    {m.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-normal mb-1.5 group-hover:text-[var(--coral)] transition-colors"
                        style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
                      {m.title}
                    </h3>
                    <p className="text-sm font-light leading-relaxed" style={{ color: "var(--light-muted)" }}>
                      {m.shortDesc}
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs font-light" style={{ color: "var(--light-muted)" }}>
                      <span>{m.readTime}</span>
                      <span>·</span>
                      <span>{m.sourceCount} sources</span>
                    </div>
                  </div>
                  <svg className="w-5 h-5 mt-1 shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                       viewBox="0 0 24 24" fill="none" stroke="var(--coral)" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      <Footer variant="light" />
    </main>
  );
}
