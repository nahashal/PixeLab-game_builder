import { useState } from "react";
import { generateGame } from "../services/gameService";
import type { Game, GameStatus } from "../types";

// Keeps track of the current game and its loading state
export function useGameGenerator() {
  const [game, setGame] = useState<Game | null>(null);
  const [status, setStatus] = useState<GameStatus>("idle");

  // Asks the service for a game and updates the screen state
  async function createGame(prompt: string) {
    setStatus("loading");
    try {
      setGame(await generateGame(prompt));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  return { game, status, createGame };
}