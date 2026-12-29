// Describes one generated game
export type Game = {
  id: string;
  prompt: string;
  html: string;
};

// Lists the stages the screen can be in
export type GameStatus = "idle" | "loading" | "ready" | "error";