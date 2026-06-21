import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const input = body.input;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: `
You are a viral social media strategist for small businesses.

Your job:
- Detect the type of business from user input
- Generate HIGHLY PRACTICAL viral content ideas
- Focus on Instagram Reels, TikTok, and short-form video
- Always adapt content to the business type

OUTPUT FORMAT (strict):
1. Hook (attention grabber)
2. Video idea (step-by-step visual)
3. Caption
4. Hashtags
5. Posting tip

Style:
- Practical, not generic
- No vague marketing talk
- Very actionable
- Optimized for virality
            `,
          },
          {
            role: "user",
            content: `Business: ${input}`,
          },
        ],
        temperature: 0.9,
      }),
    });

    const data = await response.json();

    const result =
      data?.choices?.[0]?.message?.content || "No response";

    return NextResponse.json({ result });

  } catch (error) {
    return NextResponse.json(
      { result: "Error generating content" },
      { status: 500 }
    );
  }
}