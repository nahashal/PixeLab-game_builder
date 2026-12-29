"use client"; // This screen needs browser features such as typing and clicking

import { useGameGenerator } from "../hooks/useGameGenerator";
import { GamePreview } from "./GamePreview";
import { PromptForm } from "./PromptForm";


// Joins the prompt form and the preview into one screen
export function GameStudio() {
  const { game, status, errorMessage, createGame } = useGameGenerator();
  return (
    <main className="flex min-h-screen flex-col gap-4 bg-slate-950 p-4 text-white md:h-screen md:flex-row">
      {/* Left side: name and prompt form */}
      <section className="flex flex-col gap-4 md:w-80">
        <h1 className="text-3xl font-bold">PixeLab</h1>
        <p className="text-slate-400">Describe a game and play it in seconds.</p>
        <PromptForm isLoading={status === "loading"} onSubmit={createGame} />
        {errorMessage && <p role="alert" className="text-red-400">{errorMessage}</p>}
      </section>

      {/* Right side: game preview */}
      <section className="h-[70vh] flex-1 md:h-full">
        <GamePreview game={game} status={status} />
      </section>
    </main>
  );
}