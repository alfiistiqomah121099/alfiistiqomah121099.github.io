import { anthropic, CLAUDE_MODEL } from "@/lib/anthropic";

type GeneratedWeek = {
  grammarTopic: string;
  grammarNotes: string;
  vocabTarget: number;
};

function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  return JSON.parse(raw.trim());
}

export async function generateFirstRoadmapWeek(params: {
  startingLevel: string;
  durationMin: number;
}): Promise<GeneratedWeek> {
  const message = await anthropic.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: 1024,
    thinking: { type: "adaptive" },
    system:
      "You are a German language curriculum designer building an A1-to-A2 study plan for a self-taught adult learner. " +
      "Respond with ONLY a single JSON object, no prose, no markdown fences, matching exactly this shape: " +
      '{"grammarTopic": string, "grammarNotes": string, "vocabTarget": number}. ' +
      "grammarTopic is a short title (e.g. 'Präsens & Personalpronomen'). " +
      "grammarNotes is 2-4 sentences describing what to cover this week and why it comes first. " +
      "vocabTarget is an integer between 15 and 40, the number of new vocab words to aim for this week.",
    messages: [
      {
        role: "user",
        content:
          `Learner's starting level: ${params.startingLevel}. ` +
          `Daily study session length: ${params.durationMin} minutes. ` +
          "Design week 1 of their roadmap, the very first topic they should learn.",
      },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Claude did not return a text response");
  }

  const parsed = extractJson(textBlock.text) as Partial<GeneratedWeek>;
  if (
    typeof parsed.grammarTopic !== "string" ||
    typeof parsed.grammarNotes !== "string" ||
    typeof parsed.vocabTarget !== "number"
  ) {
    throw new Error("Claude returned an unexpected shape for the roadmap week");
  }

  return {
    grammarTopic: parsed.grammarTopic,
    grammarNotes: parsed.grammarNotes,
    vocabTarget: Math.round(parsed.vocabTarget),
  };
}
