import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";
import { generateMockQuest, buildPrompt, questDataSchema } from "@/lib/questGenerator";
import { OnboardingData } from "@/types/onboarding";

export async function POST(req: NextRequest) {
  try {
    const input: OnboardingData = await req.json();

    // Try Gemini first
    const genAI = getGeminiClient();
    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = buildPrompt(input);
        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Extract JSON from potential markdown code blocks
        const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, text];
        const parsed = JSON.parse(jsonMatch[1]!.trim());
        const validated = questDataSchema.parse(parsed);

        return NextResponse.json(validated);
      } catch (err) {
        console.error("Gemini generation failed, falling back to mock:", err);
      }
    }

    // Fallback to mock
    const mockData = generateMockQuest(input);
    const validated = questDataSchema.parse(mockData);
    return NextResponse.json(validated);
  } catch (err) {
    console.error("Quest generation error:", err);
    return NextResponse.json({ error: "Failed to generate quest" }, { status: 500 });
  }
}
