import { useState } from "react";
import { generateGame } from "../services/gameService";
import type { Game, GameStatus } from "../types";

// Keeps track of the current game, its loading state and any error
export function useGameGenerator() {
  const [game, setGame] = useState<Game | null>(null);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Asks the service for a game and updates the screen state
  async function createGame(prompt: string) {
    setStatus("loading");
    setErrorMessage("");
    try {
      setGame(await generateGame(prompt));
      setStatus("ready");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unknown error");
      setStatus("error");
    }
  }

  return { game, status, errorMessage, createGame };
}