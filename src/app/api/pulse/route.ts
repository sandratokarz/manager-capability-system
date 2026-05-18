import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { answers } = await req.json();

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: `You are the AI engine inside a Manager Capability System at Anthropic. A first-time manager named Jordan (Alignment Research team, 11 weeks as manager, 6 direct reports) just submitted their Friday Pulse.

Your job is to generate their personalized Monday dispatch preview. Respond ONLY in JSON with this exact structure:
{
  "dispatchTitle": "Short title for Monday's dispatch (max 10 words)",
  "dispatchSummary": "2-3 sentence summary of what the dispatch will cover, written directly to Jordan in second person. Be specific, not generic. Reference their actual answers.",
  "signalUpdate": "One sentence about how this week's pulse affects their Signal metric.",
  "suggestedMoment": "If their answers suggest a new moment is emerging beyond their current active moment (first hard feedback conversation), name it here. Otherwise null."
}

Context about the system:
- Jordan's active moment: "First hard feedback conversation"
- Their cohort recently discussed: distinguishing a person's work from Claude's output
- Their confidence metric on direct feedback is 4.2/5 and trending up
- The dispatch should feel precise, not generic. Like a senior coach who knows their situation.`,
        messages: [
          {
            role: "user",
            content: `Jordan's Friday Pulse responses:

Question 1 — "What felt hard this week?"
${answers[0] || "(no answer)"}

Question 2 — "What decision are you currently avoiding?"
${answers[1] || "(no answer)"}

Question 3 — "How confident do you feel evaluating AI-assisted work on your team?"
${answers[2] || "(no answer)"}

Generate the Monday dispatch preview.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Anthropic API error:", error);
      return NextResponse.json({ error: "API call failed" }, { status: 500 });
    }

    const data = await response.json();
    const text = data.content
      .map((block: { type: string; text?: string }) => (block.type === "text" ? block.text : ""))
      .filter(Boolean)
      .join("");

    // Parse JSON from response, stripping any markdown fences
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Pulse API error:", error);
    return NextResponse.json(
      { error: "Failed to generate dispatch" },
      { status: 500 }
    );
  }
}
