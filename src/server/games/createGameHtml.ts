import "server-only";
import { askGemini } from "../ai/geminiClient";
import { gameInstructions } from "../ai/gamePrompt";

// Cuts out the HTML page in case the AI adds extra text around it
function extractHtml(text: string): string {
  const match = text.match(/<!DOCTYPE html>[\s\S]*<\/html>/i);
  if (!match) throw new Error("The AI did not return a complete game");
  return match[0];
}

// Turns a game idea into playable HTML
export async function createGameHtml(idea: string): Promise<string> {
  const text = await askGemini(gameInstructions, `Game idea: ${idea}`);
  return extractHtml(text);
}