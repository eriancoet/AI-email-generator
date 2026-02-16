import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: Request) {
  try {
    // Check if API key exists
    if (!process.env.ANTHROPIC_API_KEY) {
      return Response.json(
        { error: "ANTHROPIC_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const {
      goal,
      tone,
      length = "short",
      recipientName,
      senderName,
      context,
    } = body ?? {};

    const prompt = `
Write an email.

Goal: ${goal}
Tone: ${tone}
Length: ${length}
Recipient: ${recipientName ?? "N/A"}
Sender: ${senderName ?? "N/A"}

Context:
${context}
`.trim();

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt
        }
      ]
    });

    // Extract text from Claude's response
    const text = response.content[0].type === 'text' 
      ? response.content[0].text 
      : '';

    return Response.json({ text });
  } catch (err: any) {
    console.error("API Error:", err);
    return Response.json(
      { error: err?.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}