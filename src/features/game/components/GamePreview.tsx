import type { Game, GameStatus } from "../types";

// Lists what this component needs from its parent
type GamePreviewProps = {
  game: Game | null;
  status: GameStatus;
};

// Holds the message shown when no game is on screen
const messages: Record<GameStatus, string> = {
  idle: "Your game will appear here",
  loading: "Creating your game...",
  ready: "",
  error: "Something went wrong. Please try again.",
};

// Shows the game in a locked-down iframe, or a message
export function GamePreview({ game, status }: GamePreviewProps) {
  if (status !== "ready" || !game) {
    return (
      <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-slate-700 text-slate-400">
        {messages[status]}
      </div>
    );
  }

  return (
    <iframe
      key={game.id} // Reloads the preview for every new game
      title="Game preview"
      srcDoc={game.html}
      sandbox="allow-scripts" // Lets the game run, but blocks it from reaching our site
      className="h-full w-full rounded-xl border border-slate-700 bg-slate-900"
    />
  );
}