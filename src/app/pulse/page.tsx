"use client";

import { useState } from "react";
import Link from "next/link";
import { FadeIn, BackNav, Badge, Footer } from "@/components/ui";

const questions = [
  { num: "Question 1 of 3", text: "What felt hard this week?", placeholder: "Be honest. This is between you and your Monday dispatch." },
  { num: "Question 2 of 3", text: "What decision are you currently avoiding?", placeholder: "The one that keeps surfacing and you keep pushing back." },
  { num: "Question 3 of 3 · AI Adapted", text: "Your cohort raised a question about distinguishing a person's work from Claude's output. How confident do you feel evaluating that on your own team?", placeholder: "Scale of 1 to 5 is fine, or describe what you're noticing." },
];

const upcoming = [
  { week: "Week 12", question: "Questions adapt based on this week's submission and cohort session outcomes", tag: "AI generated" },
  { week: "Week 13", question: "If feedback conversation is resolved, new moment triggers and questions shift accordingly", tag: "Moment aware" },
  { week: "Week 14", question: "Org wide signal detected: multiple managers flagging similar challenges. Pulse adds a shared question.", tag: "Pattern detected" },
  { week: "Monthly", question: "Quarterly reflection prompt replaces one question. Longer form, optional. Feeds into L&D strategy review.", tag: "Strategic input" },
];

const FALLBACK = {
  dispatchTitle: "Navigating the feedback you've been postponing",
  dispatchSummary: "Based on your responses, Monday's dispatch will focus on the feedback conversation you've been avoiding and include a framework for evaluating AI assisted work on your team. Your confidence score on this new question becomes part of your Signal, tracked over time.",
  signalUpdate: "Your feedback confidence metric holds at 4.2 and your new AI evaluation confidence score will begin tracking from this week.",
  suggestedMoment: null,
};

interface DispatchResult {
  dispatchTitle: string;
  dispatchSummary: string;
  signalUpdate: string;
  suggestedMoment: string | null;
}

export default function Pulse() {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DispatchResult | null>(null);
  const [isAI, setIsAI] = useState(false);

  const handleSubmit = async () => {
    setSubmitted(true);
    setLoading(true);

    try {
      const res = await fetch("/api/pulse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.dispatchTitle) {
          setResult(data);
          setIsAI(true);
        } else {
          setResult(FALLBACK);
        }
      } else {
        setResult(FALLBACK);
      }
    } catch {
      setResult(FALLBACK);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ background: "var(--light)" }}>
      <BackNav href="/" label="Back to dashboard" variant="light" />

      {/* Hero */}
      <section className="min-h-[50vh] flex flex-col justify-center items-center px-6 pt-24 pb-16 text-center">
        <Badge color="warm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
          </svg>
          AI Driven · Adapts Weekly
        </Badge>
        <h1 className="text-[clamp(32px,5vw,48px)] font-normal leading-[1.15] mt-6 mb-4"
            style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
          Friday Pulse
        </h1>
        <p className="text-base font-light max-w-[500px] leading-relaxed" style={{ color: "var(--light-muted)" }}>
          Three questions. 90 seconds. Your answers shape Monday&apos;s dispatch and feed a real time map of where managers need support.
        </p>
      </section>

      {/* Content */}
      <div className="max-w-[620px] mx-auto px-6 pb-20">

        {/* AI context */}
        <FadeIn>
          <div className="p-5 rounded-[14px] mb-8 flex items-start gap-3.5"
               style={{ background: "var(--light-surface)", border: "1px solid var(--light-border)" }}>
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 text-base"
                 style={{ background: "var(--accent-dim)", border: "1px solid rgba(196,245,74,0.2)" }}>
              ◈
            </div>
            <p className="text-[13px] font-light leading-relaxed italic" style={{ color: "var(--light-muted)" }}>
              This week&apos;s questions are shaped by your current active moment (first hard feedback conversation) and your cohort&apos;s recent discussion about AI and ownership. The Pulse adapts to where you are, not a fixed survey.
            </p>
          </div>
        </FadeIn>

        {/* Questions */}
        {questions.map((q, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="p-8 rounded-2xl mb-5"
                 style={{ background: "var(--light-surface)", border: "1px solid var(--light-border)" }}>
              <p className="text-[11px] uppercase tracking-wider mb-3.5"
                 style={{ fontFamily: "var(--font-mono)", color: "var(--warm)" }}>
                {q.num}
              </p>
              <p className="text-[22px] leading-snug mb-5"
                 style={{ fontFamily: "var(--font-serif)", color: "var(--light-text)" }}>
                {q.text}
              </p>
              <textarea
                className="w-full min-h-[80px] p-4 rounded-[10px] text-sm outline-none resize-y transition-colors duration-200 focus:border-[var(--warm)]"
                style={{ border: "1px solid var(--light-border)", background: "#faf8f5", color: "var(--light-text)", fontFamily: "var(--font-sans)" }}
                placeholder={q.placeholder}
                value={answers[i]}
                onChange={(e) => {
                  const next = [...answers];
                  next[i] = e.target.value;
                  setAnswers(next);
                }}
                disabled={submitted}
              />
            </div>
          </FadeIn>
        ))}

        {/* Submit */}
        <FadeIn>
          <div className="flex items-center justify-between py-6 flex-wrap gap-3">
            <p className="text-xs font-light max-w-[320px] leading-relaxed" style={{ color: "var(--light-muted)" }}>
              Your responses are visible only to you and your personalized dispatch engine. The L&D team sees anonymized patterns, never individual answers.
            </p>
            <button
              onClick={handleSubmit}
              disabled={submitted}
              className="px-7 py-3 rounded-lg text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(240,197,91,0.3)] disabled:opacity-60 disabled:pointer-events-none"
              style={{ background: "var(--warm)", color: "var(--dark)", fontFamily: "var(--font-sans)" }}
            >
              {loading ? "Generating dispatch..." : submitted ? "Submitted ✓" : "Submit Pulse"}
            </button>
          </div>
        </FadeIn>

        {/* Result preview */}
        {submitted && result && (
          <FadeIn>
            <div className="mt-4 p-7 rounded-2xl animate-[fadeUp_0.6s_ease]" style={{ background: "var(--dark)", color: "var(--dark-text)" }}>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider mb-4"
                   style={{ fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)", animation: "pulseDot 2s ease infinite" }} />
                Monday Dispatch Preview · {isAI ? "Generated by Claude from your Pulse" : "Generated from your Pulse"}
              </div>
              <h3 className="text-xl mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                {result.dispatchTitle}
              </h3>
              <p className="text-sm font-light leading-[1.7]" style={{ color: "var(--dark-muted)" }}>
                {result.dispatchSummary}
              </p>
              {result.signalUpdate && (
                <p className="text-xs font-light mt-3 pt-3 leading-relaxed" style={{ color: "var(--dark-muted)", borderTop: "1px solid var(--dark-border)" }}>
                  <span style={{ color: "var(--teal)" }}>Signal update:</span> {result.signalUpdate}
                </p>
              )}
              {result.suggestedMoment && (
                <p className="text-xs font-light mt-2 leading-relaxed" style={{ color: "var(--dark-muted)" }}>
                  <span style={{ color: "var(--warm)" }}>Emerging moment detected:</span> {result.suggestedMoment}
                </p>
              )}
              <Link href="/dispatch/first-hard-feedback"
                    className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-md text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: "var(--accent)", color: "var(--dark)" }}>
                Preview the dispatch ›
              </Link>
            </div>
          </FadeIn>
        )}

        {/* Upcoming */}
        <FadeIn>
          <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--light-border)" }}>
            <p className="text-[11px] uppercase tracking-widest mb-5"
               style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
              How the Pulse evolves
            </p>
            {upcoming.map((item, i) => (
              <div key={i} className="flex justify-between items-center py-4"
                   style={{ borderBottom: i < upcoming.length - 1 ? "1px solid var(--light-border)" : "none" }}>
                <span className="text-xs min-w-[70px] shrink-0" style={{ fontFamily: "var(--font-mono)", color: "var(--light-muted)" }}>
                  {item.week}
                </span>
                <span className="flex-1 text-sm font-normal px-4" style={{ color: "var(--light-text)" }}>
                  {item.question}
                </span>
                <span className="text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full whitespace-nowrap"
                      style={{ fontFamily: "var(--font-mono)", background: "rgba(240,197,91,0.08)", color: "var(--warm)", border: "1px solid rgba(240,197,91,0.15)" }}>
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <Footer variant="light" />
    </main>
  );
}
