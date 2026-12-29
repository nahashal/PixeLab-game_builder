import { sampleGame } from "../data/sampleGame";
import type { Game } from "../types";

// Creates a game from a prompt (returns the test game until we connect the AI)
export async function generateGame(prompt: string): Promise<Game> {
  return { id: Date.now().toString(), prompt, html: sampleGame };
}