import type { Game } from "../types";

// Asks our own server to create a game
export async function generateGame(prompt: string): Promise<Game> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  // Passes the server's error message to the screen
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}