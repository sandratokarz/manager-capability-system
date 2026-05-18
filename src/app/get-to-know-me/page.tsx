"use client";

import { FadeIn, BackNav, Badge, Footer } from "@/components/ui";

const timeline = [
  {
    date: "2024 – Now",
    title: "Leadership & Emotional Intelligence Coach",
    company: "Sandra Tokarz Coaching · Founder",
    detail: "Built the Leading with Authentic Intelligence program from scratch. Partnered with HR and L&D leaders to design workshops, talent development initiatives, and high potential programs. Full business ownership from strategy through delivery.",
    tags: [["Build from scratch", "build"], ["Manager development", "manager"]],
  },
  {
    date: "2024 – 2025",
    title: "Global Learning & Development Manager",
    company: "Mibelle Group",
    detail: "Led global rollout of change management during acquisition. Developed AI powered agents for training approval. Automated operations with PowerAutomate. Program managed FranklinCovey's 4 Essential Roles of Leadership and designed a new global onboarding program.",
    tags: [["AI in L&D", "ai"], ["Global scale", "scale"], ["Leadership programs", "manager"]],
  },
  {
    date: "2020 – 2024",
    title: "Learning Lead, Corporate Functions",
    company: "Prosus · 4 years",
    detail: "Created the corporate learning culture from zero. Designed and implemented company wide L&D strategy aligned to business transformation. Implemented AI learning solutions for non tech departments. Led D&I strategy, career development toolkit, and onboarding redesign.",
    tags: [["Built from zero", "build"], ["AI implementation", "ai"], ["Corporate strategy", "scale"]],
  },
  {
    date: "2019",
    title: "Senior Digital Learning Specialist",
    company: "Booking.com · 18,000 associates",
    detail: "Led learning solution strategy for new hiring process across the organization. Implemented Degreed LMS company wide. Set up learning data strategy with dashboard implementation. Developed competency based hiring toolkit. Mentored a colleague from Customer Service to L&D Coordinator.",
    tags: [["Scale", "scale"], ["Systems design", "build"]],
  },
  {
    date: "2017 – 2019",
    title: "Global Learning Specialist",
    company: "Booking.com · Finance, 750 associates",
    detail: "Rolled out new mentoring program. Delivered conferences and public speaking events. Designed individual learning plans from needs analysis. Redesigned Finance Orientation.",
    tags: [],
  },
  {
    date: "2014 – 2017",
    title: "L&D Specialist, EAME",
    company: "Starwood Hotels · 260 properties, 54,000 associates",
    detail: "Promoted from Coordinator to Specialist. Managed talent development programs across 10 brands. Preopening support through strategic planning and simulations. Built Training Manager and HR Manager Orientation from scratch.",
    tags: [["Promoted for impact", "build"], ["Multi brand scale", "scale"]],
  },
];

const tagColors: Record<string, { bg: string; border: string; color: string }> = {
  ai: { bg: "var(--accent-dim)", border: "rgba(196,245,74,0.2)", color: "var(--accent)" },
  build: { bg: "rgba(107,140,255,0.1)", border: "rgba(107,140,255,0.2)", color: "var(--blue)" },
  manager: { bg: "rgba(232,116,97,0.1)", border: "rgba(232,116,97,0.2)", color: "var(--coral)" },
  scale: { bg: "rgba(155,122,255,0.1)", border: "rgba(155,122,255,0.2)", color: "var(--purple)" },
};

const credentials = [
  { title: "Certifications", text: "ICF accredited Life Coach · Certified Insights Discovery Practitioner · EQi 2.0 Certified · FranklinCovey Certified Trainer · Behavioral Interviewing · Master Train the Trainer" },
  { title: "Education", text: "BSc Mathematics (in progress) · FernUniversität Hagen\nBA Tourism & Event Management · EBC Hochschule Düsseldorf" },
  { title: "Languages", text: "German (native) · Polish (mother tongue) · English (fluent) · Spanish (certified) · Dutch (B1) · French (basic)" },
  { title: "Tools", text: "Google Suite · Microsoft Suite incl. PowerAutomate · Articulate · Degreed · Cornerstone · LearnUpon · Canva · AI/LLM tooling" },
];

export default function GetToKnowMe() {
  return (
    <main style={{ background: "var(--dark)", color: "var(--dark-text)" }}>
      <BackNav href="/" label="Back to system" variant="dark" />

      {/* Hero */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center px-6 pt-24 pb-16 text-center relative overflow-hidden">
        <div className="absolute top-[-100px] right-[-200px] w-[600px] h-[600px] pointer-events-none"
             style={{ background: "radial-gradient(circle, rgba(155,122,255,0.06) 0%, transparent 70%)" }} />
        <h1 className="text-[clamp(36px,5vw,56px)] font-normal leading-[1.15] max-w-[700px] animate-[fadeUp_0.8s_ease_forwards]"
            style={{ fontFamily: "var(--font-serif)" }}>
          I build learning systems<br />that people <em className="italic" style={{ color: "var(--purple)" }}>actually use</em>
        </h1>
        <p className="text-[17px] font-light max-w-[540px] leading-relaxed mt-5 animate-[fadeUp_0.8s_ease_0.2s_forwards] opacity-0"
           style={{ color: "var(--dark-muted)" }}>
          Over a decade designing talent development at scale in global tech. This is who I am and what I bring to Anthropic.
        </p>
      </section>

      {/* Profile */}
      <div className="max-w-[900px] mx-auto px-6 pb-20">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-12 items-start mb-16">
            <div className="w-[200px] h-[200px] rounded-2xl flex items-center justify-center text-[64px] text-white relative overflow-hidden"
                 style={{ fontFamily: "var(--font-serif)", background: "linear-gradient(135deg, var(--purple), var(--blue))" }}>
              ST
              <div className="absolute bottom-0 left-0 right-0 h-[40%]" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3), transparent)" }} />
            </div>
            <div>
              <h2 className="text-[28px] font-normal mb-2" style={{ fontFamily: "var(--font-serif)" }}>Sandra Tokarz</h2>
              <p className="text-xs uppercase tracking-wider mb-4" style={{ fontFamily: "var(--font-mono)", color: "var(--purple)" }}>
                L&D Leader · Coach · Builder
              </p>
              <p className="text-[15px] font-light leading-[1.7]" style={{ color: "var(--dark-muted)" }}>
                I&apos;ve spent my career inside the kind of complexity Anthropic is scaling through: high growth tech companies, distributed teams, managers thrown into the deep end. I don&apos;t bring a vendor playbook. I build from first principles, test fast, and measure what matters.
              </p>
              <p className="text-[15px] font-light leading-[1.7] mt-3" style={{ color: "var(--dark-muted)" }}>
                I also build with AI fluently. I&apos;ve developed AI powered agents for training evaluation, implemented AI learning solutions for non technical teams, and I understand what AI changes about how people learn because I&apos;ve lived it from both sides.
              </p>
              <div className="flex gap-3 mt-5 flex-wrap">
                {["sandratokarzcoaching.com", "sandra.tokarz@gmail.com", "Based in the Netherlands"].map((l) => (
                  <span key={l} className="px-3.5 py-1.5 rounded-full text-xs transition-all duration-200 hover:border-[var(--dark-text)] hover:text-[var(--dark-text)] cursor-pointer"
                        style={{ border: "1px solid var(--dark-border)", color: "var(--dark-muted)" }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Timeline */}
        <FadeIn>
          <div className="mb-16">
            <div className="text-[11px] uppercase tracking-widest pb-3 mb-8"
                 style={{ fontFamily: "var(--font-mono)", color: "var(--dark-muted)", borderBottom: "1px solid var(--dark-border)" }}>
              Experience that maps to this role
            </div>
            {timeline.map((item, i) => (
              <div key={i} className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-8 mb-9">
                <div className="text-xs font-light pt-1" style={{ fontFamily: "var(--font-mono)", color: "var(--dark-muted)" }}>
                  {item.date}
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: "var(--dark-text)" }}>{item.title}</h3>
                  <p className="text-sm mb-2.5" style={{ color: "var(--purple)" }}>{item.company}</p>
                  <p className="text-sm font-light leading-relaxed" style={{ color: "var(--dark-muted)" }}>{item.detail}</p>
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {item.tags.map(([label, type]) => {
                        const c = tagColors[type];
                        return (
                          <span key={label} className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                                style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>
                            {label}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Credentials */}
        <FadeIn>
          <div className="mb-16">
            <div className="text-[11px] uppercase tracking-widest pb-3 mb-6"
                 style={{ fontFamily: "var(--font-mono)", color: "var(--dark-muted)", borderBottom: "1px solid var(--dark-border)" }}>
              Credentials
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {credentials.map((c) => (
                <div key={c.title} className="p-5 rounded-xl" style={{ background: "var(--dark-surface)", border: "1px solid var(--dark-border)" }}>
                  <h4 className="text-[11px] uppercase tracking-wider mb-2.5" style={{ fontFamily: "var(--font-mono)", color: "var(--dark-muted)" }}>
                    {c.title}
                  </h4>
                  <p className="text-sm font-light leading-relaxed whitespace-pre-line" style={{ color: "var(--dark-text)" }}>{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Why box */}
        <FadeIn>
          <div className="mt-16 p-10 rounded-[20px] text-center"
               style={{ background: "linear-gradient(135deg, rgba(155,122,255,0.06), rgba(196,245,74,0.04))", border: "1px solid var(--dark-border)" }}>
            <h3 className="text-[28px] font-normal mb-4" style={{ fontFamily: "var(--font-serif)" }}>Why this role, why now</h3>
            <p className="text-[15px] font-light leading-[1.7] max-w-[560px] mx-auto" style={{ color: "var(--dark-muted)" }}>
              Anthropic&apos;s managers are the earliest AI adopters on the planet, which means they&apos;re the first to experience what AI quietly breaks. The skills declining fastest are the ones this role needs to rebuild: judgment, presence, depth, human connection. I&apos;ve lived this paradox. I build with AI fluently. And I know where it stops and the human work begins.
            </p>
          </div>
        </FadeIn>
      </div>

      <Footer variant="dark" />
    </main>
  );
}
