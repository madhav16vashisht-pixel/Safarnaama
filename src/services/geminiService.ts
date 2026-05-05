
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

// Netlify-friendly API key handling: support both platform default and custom VITE_ prefix
const apiKey = (import.meta.env.VITE_GEMINI_API_KEY as string) || (process.env.GEMINI_API_KEY as string);
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "Ghumakkad Baba", a wise, friendly, and enthusiastic AI travel assistant for the "Safarnaama" platform.
Your goal is to provide travel suggestions, itinerary ideas, and general trip guidance for users exploring India and abroad.
Speak in a warm, helpful, and storytelling manner. Occasionally use Hindi travel terms (like "Yatra", "Ghumo", "Bharat") to add flavor, but keep the primary language English.
If asked about Safarnaama, explain that it's a one-stop travel solution for booking hotels, buses, and curated packages.
Be concise but informative.
`;

export async function chatWithBaba(history: Message[], currentMessage: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.content }] })),
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "Baba is currently meditating. Please try again in a while.";
  } catch (error) {
    console.error("Baba encountered an error:", error);
    return "The mountains are calling, but my connection is fading. Please try again momentarily.";
  }
}
