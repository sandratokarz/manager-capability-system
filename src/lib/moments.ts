export interface MomentStep {
  num: string;
  color: string;
  textColor: string;
  title: string;
  desc: string;
}

export interface MomentPattern {
  good: string;
  common: string;
}

export interface MomentSource {
  initials: string;
  text: string;
  detail: string;
}

export interface Moment {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  readTime: string;
  sourceCount: number;
  diagnosisTitle: string;
  diagnosisP1: string;
  diagnosisP2: string;
  quote: string;
  quoteAuthor: string;
  steps: MomentStep[];
  pattern: MomentPattern;
  source: MomentSource;
}

const C = {
  coral: { color: "rgba(232,116,97,0.08)", textColor: "var(--coral)" },
  teal: { color: "rgba(91,196,184,0.08)", textColor: "var(--teal)" },
  blue: { color: "rgba(107,140,255,0.08)", textColor: "var(--blue)" },
};

export const moments: Moment[] = [
  {
    id: "first-hard-feedback",
    number: "01",
    title: "First hard feedback conversation",
    shortDesc: "Someone on your team isn't meeting the bar and you haven't said it directly yet.",
    readTime: "3 min read",
    sourceCount: 6,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "You've noticed a gap between what someone on your team is delivering and what the role requires. You may have mentioned it indirectly, adjusted around it, or hoped it would self correct. It hasn't. The conversation you need to have is the one you've been postponing.",
    diagnosisP2: "This is the most common moment where first time managers stall. Not because they don't see the problem, but because they don't trust themselves to hold the conversation without damaging the relationship.",
    quote: "I kept telling myself it would get better on its own. It didn't. The delay made everything harder.",
    quoteAuthor: "Engineering Manager, Anthropic · 8 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Name the gap, not the person", desc: "Frame it as the distance between what's needed and what's happening, not as a character assessment. \"The pull requests over the last three weeks haven't met our review bar\" is specific. \"You're not performing\" is a judgment." },
      { num: "02", ...C.teal, title: "Say the uncomfortable thing in the first 90 seconds", desc: "Don't build up to it. Don't start with small talk or sandwich it in compliments. Open with what's true. The person already senses something is off. Delaying confirmation erodes trust." },
      { num: "03", ...C.blue, title: "Hold silence after you say it", desc: "The instinct will be to fill the space, qualify, soften. Don't. Let them process. Let them respond. The silence is where the real conversation begins." },
      { num: "04", ...C.coral, title: "Close with a shared plan, not a lecture", desc: "Ask them what support they need. Agree on what changes in the next two weeks. Write it down together. Follow up exactly when you said you would." },
    ],
    pattern: {
      good: "The person leaves knowing exactly what needs to change, by when, and what help is available. They feel respected. They may not feel good, but they feel clear. You follow up within a week, not when it's convenient.",
      common: "The manager hints at the issue without stating it directly. The person leaves confused about whether it was serious. No timeline is set. The follow up drifts. The problem compounds. The next conversation is even harder.",
    },
    source: { initials: "AT", text: "Built from internal interviews", detail: "This dispatch was developed from structured conversations with six managers across Alignment Research, Policy, and Engineering who navigated this moment in their first year. Not vendor content." },
  },
  {
    id: "first-underperformer",
    number: "02",
    title: "First underperformer on the team",
    shortDesc: "The gap between what's needed and what's being delivered has become a pattern, not an incident.",
    readTime: "4 min read",
    sourceCount: 5,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "One feedback conversation wasn't enough. The pattern is continuing. You're now managing around this person, redistributing their work to others, or lowering the bar without admitting it. The team notices, even if nobody says anything.",
    diagnosisP2: "This is where first time managers lose the most time. Not because they don't act, but because they act too slowly. Every week of delay costs you credibility with the people who are performing.",
    quote: "I spent three months trying to coach someone up. My best engineer left during that time. She told me in her exit interview she didn't think I held the bar.",
    quoteAuthor: "Research Lead, Anthropic · 14 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Separate the person from the pattern", desc: "You're not judging their character. You're naming a sustained gap between role expectations and output. Document specific examples from the last 4 to 6 weeks with dates and deliverables." },
      { num: "02", ...C.teal, title: "Set a concrete improvement window", desc: "Two to four weeks with weekly checkpoints. Be explicit about what success looks like at the end. Vague plans produce vague outcomes." },
      { num: "03", ...C.blue, title: "Tell your People partner early", desc: "Don't wait until you've decided to exit the person. Loop in your People partner when you first see the pattern. They can help you build a fair process and avoid common mistakes." },
      { num: "04", ...C.coral, title: "Protect the rest of the team", desc: "Acknowledge the load others are carrying without naming the underperformer. Make sure your top performers feel seen. Their patience is not infinite." },
    ],
    pattern: {
      good: "The person either improves measurably within the window or transitions out with dignity. The team trusts that the bar is real. Your People partner confirms the process was fair and documented.",
      common: "The improvement plan is vague and stretches to three months. The person improves slightly then reverts. Meanwhile, the team's trust in your judgment erodes. The eventual exit is messier and more painful for everyone.",
    },
    source: { initials: "MR", text: "Built from internal interviews", detail: "Sourced from five managers across Research and Engineering who managed underperformance in their first year, including two who handled exits. Validated by People team." },
  },
  {
    id: "direct-report-struggling",
    number: "03",
    title: "First time a direct report is struggling mentally",
    shortDesc: "Someone on your team is visibly not okay and you're not sure where your role begins or ends.",
    readTime: "3 min read",
    sourceCount: 7,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "You've noticed changes: missed meetings, shorter messages, withdrawal from the team, or a direct disclosure. You care about this person but you're not a therapist. You don't know what to say, and you're afraid of making it worse.",
    diagnosisP2: "Most new managers either over-function (trying to fix it) or under-function (pretending they don't see it). Neither works. Your job is to be a consistent, safe presence and to connect them to the right resources.",
    quote: "I kept asking 'how are you?' and getting 'fine.' It took me weeks to realize I needed to say what I was actually seeing, not just ask a generic question.",
    quoteAuthor: "Policy Team Manager, Anthropic · 6 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Name what you observe, not what you diagnose", desc: "\"I've noticed you've been quieter in standups and missed two deadlines this week. I wanted to check in.\" Don't label their experience. Describe what you see and open the door." },
      { num: "02", ...C.teal, title: "Listen more than you speak", desc: "If they share something, your job is to receive it without fixing it. Resist the urge to problem solve. \"Thank you for telling me\" is enough. Silence after they speak is not a failure." },
      { num: "03", ...C.blue, title: "Know the resources and offer them", desc: "Have the EAP details, benefits overview, and any relevant leave policies ready before the conversation. Don't prescribe them. Mention them once and let the person decide." },
      { num: "04", ...C.coral, title: "Adjust the work without making it about the struggle", desc: "Reduce load, extend deadlines, or redistribute quietly. Frame it as workload management, not accommodation. Protect their privacy and dignity." },
    ],
    pattern: {
      good: "The person feels seen without feeling exposed. They know you're a safe person to come to. They have resource information without pressure. The work adjustments are practical and private. You check in again in a week.",
      common: "The manager avoids the conversation entirely, or overreacts by pulling the person off projects. The person feels either invisible or singled out. No resources are mentioned. The isolation deepens.",
    },
    source: { initials: "EL", text: "Built from internal interviews", detail: "Developed with seven managers and Anthropic's People team, including input from the wellbeing program lead. Reviewed for sensitivity and accuracy." },
  },
  {
    id: "first-team-conflict",
    number: "04",
    title: "First team conflict you have to resolve",
    shortDesc: "Two people on your team are in friction and it's starting to affect everyone around them.",
    readTime: "3 min read",
    sourceCount: 5,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "It might look like a disagreement about a technical approach, a code review that got heated, or tension around who owns a workstream. But the real issue is almost never the surface issue. Someone feels unheard, undermined, or unfairly treated.",
    diagnosisP2: "New managers either avoid the conflict hoping it resolves itself or pick a side too quickly. Both approaches make it worse. The team is watching how you handle this. It sets the precedent for every future disagreement.",
    quote: "I tried to stay neutral by staying silent. It didn't read as neutral. It read as not caring.",
    quoteAuthor: "Infrastructure Team Lead, Anthropic · 10 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Talk to each person separately first", desc: "Never start with a three way conversation. Hear each side privately. Ask \"what happened from your perspective?\" and listen without reacting. Your goal is to understand the full picture before doing anything." },
      { num: "02", ...C.teal, title: "Identify the real issue underneath", desc: "Technical disagreements are usually about respect, ownership, or trust. Once you hear both sides, name the pattern you see: \"It sounds like this is really about who has decision authority on X.\"" },
      { num: "03", ...C.blue, title: "Bring them together with a clear frame", desc: "Set the purpose of the meeting explicitly: \"We're here to agree on how we'll work together on X going forward.\" Don't relitigate the past. Focus on the working agreement." },
      { num: "04", ...C.coral, title: "Follow up within a week", desc: "Check in with each person separately. Ask if the agreement is holding. Make it clear that coming to you with friction is expected, not a failure." },
    ],
    pattern: {
      good: "Both people feel heard. A working agreement exists. The team sees that conflict gets addressed, not ignored. The precedent is set: this team resolves things directly.",
      common: "The manager picks a side or avoids involvement. One person feels vindicated, the other resentful. The conflict goes underground. It resurfaces worse, usually at the worst possible time.",
    },
    source: { initials: "KP", text: "Built from internal interviews", detail: "Sourced from five managers who resolved interpersonal conflicts in technical teams. Includes one case that escalated to HR and one that was resolved in a single conversation." },
  },
  {
    id: "disagree-with-above",
    number: "05",
    title: "First time you disagree with a decision from above",
    shortDesc: "Leadership made a call you think is wrong and your team is looking to you for a response.",
    readTime: "3 min read",
    sourceCount: 4,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "A decision came down from leadership that you disagree with. Maybe it's a reorg, a priority shift, a policy change, or a resource cut. Your team is reading your face. They want to know if you're going to fight for them, comply silently, or pretend you agree.",
    diagnosisP2: "This moment defines whether your team trusts you as someone who represents them honestly upward while still executing the decisions that get made. Get it wrong in either direction and you lose credibility.",
    quote: "I badmouthed the decision to my team thinking it would build solidarity. It just made them feel like nobody was in control.",
    quoteAuthor: "Safety Team Manager, Anthropic · 12 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Push back through the right channel first", desc: "Before you say anything to your team, raise your concerns directly with your manager or the decision maker. Be specific about impact, not just disagreement. \"This will slow the alignment work by three weeks because...\" lands differently than \"I don't agree.\"" },
      { num: "02", ...C.teal, title: "Disagree and commit with honesty", desc: "If the decision stands after you've pushed back, commit to it without faking enthusiasm. You can tell your team: \"I raised concerns about X. The decision is Y. Here's how we're going to make it work.\"" },
      { num: "03", ...C.blue, title: "Never triangulate", desc: "Don't position yourself as the team's ally against leadership. And don't pretend you agree when you don't. Both are forms of dishonesty that erode trust in different directions." },
      { num: "04", ...C.coral, title: "Translate the decision into action", desc: "Your team needs to know what changes, what stays the same, and what you need from them. Convert the decision into concrete next steps within 48 hours." },
    ],
    pattern: {
      good: "Your team knows you advocated for them. They also know you'll execute decisions even when you disagree. They trust the process because you were transparent about it. Leadership trusts you because you challenged privately and committed publicly.",
      common: "The manager either becomes a vent channel (\"I know, it's stupid, but we have to do it\") or a silent enforcer. The team either feels abandoned or coddled. Neither builds the kind of trust that survives the next hard decision.",
    },
    source: { initials: "RJ", text: "Built from internal interviews", detail: "Sourced from four managers who navigated significant disagreements with leadership during Anthropic's scaling phase. Two involved org restructures, two involved priority shifts." },
  },
  {
    id: "first-exec-presentation",
    number: "06",
    title: "First exec presentation where something is on the line",
    shortDesc: "You're presenting to senior leadership and the outcome matters for your team.",
    readTime: "3 min read",
    sourceCount: 4,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "You've been asked to present to VPs or execs. Maybe it's a project review, a resource request, or a strategy pitch. The stakes are real: your team's work, headcount, or direction depends on how this lands.",
    diagnosisP2: "New managers prepare by over-building slides. What they should prepare is their thinking. Executives at Anthropic don't want a tour of your work. They want to understand your judgment, your trade-offs, and what you need from them.",
    quote: "I built a 30 slide deck. The VP stopped me on slide 3 and asked 'what do you actually need from us?' I didn't have a clear answer.",
    quoteAuthor: "Product Manager, Anthropic · 9 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Lead with the ask or the decision", desc: "First slide, first sentence: what do you need from this room? A decision, a resource, alignment, awareness? If they know why they're listening, they'll listen differently." },
      { num: "02", ...C.teal, title: "Prepare for the questions, not just the content", desc: "Executives will interrupt. That's not rude, it's how they process. Prepare the five hardest questions you could be asked and have clear, honest answers. \"I don't know yet, here's how we'll find out\" is a valid answer." },
      { num: "03", ...C.blue, title: "Show your reasoning, not just your conclusion", desc: "What did you consider? What did you rule out? What's the biggest risk? Anthropic leaders want to see how you think, not just what you decided." },
      { num: "04", ...C.coral, title: "End with what happens next", desc: "Close with the concrete next step and who owns it. \"We'll have a decision by Friday\" or \"I'll send the updated plan by EOD Monday.\" Never end with \"any questions?\"" },
    ],
    pattern: {
      good: "The room is clear on what you need. They engage with your reasoning. The decision or alignment happens in the meeting. You leave with a clear next step and your credibility intact.",
      common: "The manager presents a comprehensive overview that doesn't land. Executives get impatient, start asking questions the manager isn't prepared for, and the meeting ends without a clear outcome. The follow up email tries to recover what the meeting didn't achieve.",
    },
    source: { initials: "DL", text: "Built from internal interviews", detail: "Sourced from four managers and two executive assistants who observed dozens of leadership presentations. Includes specific feedback patterns from VP-level reviewers." },
  },
  {
    id: "first-person-wants-to-leave",
    number: "07",
    title: "First person who wants to leave",
    shortDesc: "Someone on your team has told you they're considering leaving, or you can see the signs.",
    readTime: "3 min read",
    sourceCount: 5,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "They've either told you directly or the signals are clear: shorter messages, declining optional meetings, updating their LinkedIn, less investment in long term projects. You feel a mix of urgency, guilt, and the temptation to either over-accommodate or withdraw.",
    diagnosisP2: "New managers often panic and make promises they can't keep, or take it personally and start emotionally distancing. Both responses accelerate the departure. Your job is to understand what's actually driving this and respond with honesty.",
    quote: "She told me she was exploring options. I panicked and promised a promotion I couldn't deliver. When it fell through, I lost her trust completely. She left a month later.",
    quoteAuthor: "ML Team Manager, Anthropic · 11 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Ask what would make them stay, and listen", desc: "Don't assume it's compensation. Often it's about growth, challenge, recognition, or feeling like their work matters. Ask directly: \"What would need to be true for you to want to stay?\" Then actually listen." },
      { num: "02", ...C.teal, title: "Be honest about what you can and can't change", desc: "Don't promise what you can't deliver. If you can change something, say so with a timeline. If you can't, say that too. \"I can't change the team structure, but I can change your project scope this quarter\" is more trustworthy than vague assurances." },
      { num: "03", ...C.blue, title: "Don't make it about you", desc: "Their departure is not a judgment on your management. Resist the urge to guilt them, over-accommodate, or withdraw emotionally. Stay professional and genuinely curious." },
      { num: "04", ...C.coral, title: "Plan for both outcomes", desc: "While you work to retain them, quietly start thinking about succession. Who picks up their work? What knowledge needs to be transferred? Hoping for the best while planning for the worst is not disloyal. It's responsible." },
    ],
    pattern: {
      good: "The person feels heard and respected regardless of whether they stay. If they stay, it's because something real changed. If they leave, the transition is smooth and the relationship is preserved. The team sees that departures are handled with dignity.",
      common: "The manager either panics and over-promises or takes it personally and checks out. The person leaves feeling like they weren't valued. The transition is chaotic. The remaining team wonders if the same thing would happen to them.",
    },
    source: { initials: "SN", text: "Built from internal interviews", detail: "Sourced from five managers who experienced retention conversations in their first year. Three retained the person, two managed departures. Includes insights from exit interview data." },
  },
  {
    id: "first-solo-hire",
    number: "08",
    title: "First hire you have to make alone",
    shortDesc: "You own the decision on who joins your team and the weight of it is new.",
    readTime: "4 min read",
    sourceCount: 5,
    diagnosisTitle: "What's actually happening",
    diagnosisP1: "You've been given a headcount. You're writing the job description, reviewing resumes, running interviews, and making the call. Previously someone above you made the final decision. Now it's yours. The anxiety isn't about the process. It's about the permanence: this person will shape your team's culture, output, and dynamics.",
    diagnosisP2: "New managers tend to hire for skill similarity (people who think like them) or over-index on credentials. The best hires at Anthropic are often the ones who fill a gap the manager didn't know they had.",
    quote: "I hired someone technically brilliant who couldn't collaborate. It took six months to understand the damage and another three to recover from it.",
    quoteAuthor: "Interpretability Team Lead, Anthropic · 15 months tenure",
    steps: [
      { num: "01", ...C.coral, title: "Define the gap before writing the role", desc: "Don't start with a job description. Start with: what can't my team do right now that it needs to? What's the bottleneck? The role should fill a real gap, not a generic one." },
      { num: "02", ...C.teal, title: "Interview for judgment, not just skill", desc: "At Anthropic, technical skill is necessary but insufficient. Design at least one interview question that tests how the person thinks when there's no clear right answer. How they handle ambiguity tells you more than how they handle a coding problem." },
      { num: "03", ...C.blue, title: "Include your team in the process", desc: "The people who'll work alongside this hire should have input. Not a veto, but a voice. It builds ownership and catches blind spots you can't see from your position." },
      { num: "04", ...C.coral, title: "Trust your instinct on culture, verify on skill", desc: "If something feels off about fit but the resume is perfect, slow down. Reference checks exist for a reason. A wrong hire costs more than a delayed hire in every measurable way." },
    ],
    pattern: {
      good: "You hired someone who makes the team better in a way you didn't fully anticipate. The team feels ownership over the hire. The onboarding is smooth because you defined the role clearly from the start. Six months in, you can't imagine the team without them.",
      common: "You hired the most credentialed candidate. They're technically strong but the collaboration isn't there. The team tolerates them but doesn't trust them. You spend more time managing the friction than the work. The gap you were trying to fill is still there.",
    },
    source: { initials: "VP", text: "Built from internal interviews", detail: "Sourced from five managers who made their first independent hire at Anthropic. Includes two cases where the hire was exceptional and one where it required course correction within 90 days." },
  },
];

export function getMomentById(id: string): Moment | undefined {
  return moments.find((m) => m.id === id);
}
