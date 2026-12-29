import { useState, type FormEvent } from "react";

// Lists what this component needs from its parent
type PromptFormProps = {
  isLoading: boolean;
  onSubmit: (prompt: string) => void;
};

// Shows the prompt box and the create button
export function PromptForm({ isLoading, onSubmit }: PromptFormProps) {
  const [prompt, setPrompt] = useState("");
  const cleanPrompt = prompt.trim();

  // Sends the prompt without reloading the page
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(cleanPrompt);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <textarea
        aria-label="Game idea"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="A cat that dodges falling coconuts"
        className="h-32 rounded-xl border border-slate-700 bg-slate-900 p-3"
      />
      <button
        type="submit"
        disabled={!cleanPrompt || isLoading} // Stops empty prompts and double clicks
        className="rounded-xl bg-sky-500 p-3 font-semibold text-slate-950 disabled:opacity-40"
      >
        {isLoading ? "Creating..." : "Create game"}
      </button>
    </form>
  );
}