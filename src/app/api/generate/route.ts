import { ApiError } from "@google/genai";
import { createGameHtml } from "@/server/games/createGameHtml";

const MAX_PROMPT_LENGTH = 500; // Keeps requests small and cheap

// Receives a prompt and sends back a game
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";

  // Rejects empty or very long prompts
  if (!prompt || prompt.length > MAX_PROMPT_LENGTH) {
    return Response.json({ error: "Write an idea of up to 500 characters." }, { status: 400 });
  }

  try {
    const html = await createGameHtml(prompt);
    return Response.json({ id: crypto.randomUUID(), prompt, html });
  } catch (error) {
    console.error("Game generation failed:", error); // Shows the real reason in your terminal

    // Explains when the free Gemini limit is used up
    if (error instanceof ApiError && error.status === 429) {
      return Response.json({ error: "The AI limit has been reached. Try again later." }, { status: 429 });
    }
    return Response.json({ error: "Could not create the game. Please try again." }, { status: 500 });
  }
}