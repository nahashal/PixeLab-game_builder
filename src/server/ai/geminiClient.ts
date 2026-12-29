import "server-only"; // Stops this file from ever reaching the browser
import { GoogleGenAI } from "@google/genai";

// Sends a request to Gemini and returns its text
export async function askGemini(instructions: string, prompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model) throw new Error("GEMINI_API_KEY or GEMINI_MODEL is missing");

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: { systemInstruction: instructions, maxOutputTokens: 32000 },
  });

  return response.text ?? "";
}