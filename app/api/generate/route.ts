import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { sport, opponentTeam, gameFootage, yourStrengths, gameFormat, tacticalFocus, formation, setPieceImportance } = await req.json();

    if (!sport || !opponentTeam) {
      return NextResponse.json({ error: "Sport and opponent team are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert tactical analyst and scout with deep knowledge of formations, set-piece strategies, and opposition scouting across multiple team sports.";

    const userPrompt = `Generate a comprehensive opponent scouting report based on:

- **Sport**: ${sport}
- **Opponent Team**: ${opponentTeam}
- **Recent Game Footage**: ${gameFootage || "General scouting"}
- **Your Team Strengths**: ${yourStrengths || "Not specified"}
- **Game Format**: ${gameFormat || "Standard"}
- **Tactical Focus**: ${tacticalFocus || "Balanced approach"}
- **Formation / System**: ${formation || "Flexible based on opponent"}
- **Set Piece Importance**: ${setPieceImportance || "Standard"}

Please provide:

1. **Opponent Tactical Analysis** — How ${opponentTeam} typically sets up and plays in ${sport}, based on tactical patterns for their formation: ${formation || "their usual system"}.
2. **Formation Breakdown** — In-depth analysis of the opponent's likely formation, including defensive shape, attacking width, and transitions. Reference ${gameFormat || "standard"} game format.
3. **Key Player Profiles** — Identify 3-5 key players from ${opponentTeam}, their roles, strengths, and how to neutralize their influence.
4. **Strength / Weakness Assessment** — Honest assessment of where ${opponentTeam} is most dangerous (${sport}) and where they are most vulnerable based on tactical principles.
5. **Exploit Opportunities** — Specific tactical opportunities to exploit opponent weaknesses using your team strengths: ${yourStrengths || "your squad's attributes"}.
6. **Defensive Assignment Recommendations** — Specific marking assignments, defensive cover strategies, and individual player instructions for containing ${opponentTeam}'s threats.
7. **Set Piece Threats** — Analysis of ${opponentTeam}'s set piece (corners, free kicks, penalties) routines and who the key threats are. Set piece importance: ${setPieceImportance || "standard"}.
8. **Game Plan Suggestions** — A structured pre-game plan including: pressing triggers, build-up play priorities, transition priorities, and in-game adjustment triggers.
9. **Scout Summary Card** — A concise one-page summary with opponent's best XI threats, weak points, and 3 tactical keys to the game.

Use clear tactical language, bullet points, and diagrams described in text where helpful.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("API error:", error?.message || error);
    return NextResponse.json({ error: "Failed to generate scouting report. Please try again." }, { status: 500 });
  }
}
