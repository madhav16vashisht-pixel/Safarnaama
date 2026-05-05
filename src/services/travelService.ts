
import { GoogleGenAI, Type } from "@google/genai";

// Netlify-friendly API key handling
const apiKey = (import.meta.env.VITE_GEMINI_API_KEY as string) || (process.env.GEMINI_API_KEY as string);
const ai = new GoogleGenAI({ apiKey });

export interface Hotel {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  image: string;
  features: string[];
  description: string;
}

export interface Bus {
  id: string;
  operator: string;
  type: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  rating: number;
  seatsLeft: number;
}

export const travelService = {
  async searchHotels(city: string): Promise<Hotel[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a list of 5 realistic luxury and boutique hotels in ${city}, India. Return as JSON.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                location: { type: Type.STRING },
                pricePerNight: { type: Type.NUMBER },
                rating: { type: Type.NUMBER },
                image: { type: Type.STRING },
                features: { type: Type.ARRAY, items: { type: Type.STRING } },
                description: { type: Type.STRING }
              },
              required: ["id", "name", "location", "pricePerNight", "rating", "image", "features", "description"]
            }
          }
        }
      });
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Hotel search failed:", error);
      return [];
    }
  },

  async searchBuses(from: string, to: string): Promise<Bus[]> {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a list of 5 realistic bus schedules from ${from} to ${to}, India. Use operators like RedBus, ZingBus, IntrCity. Return as JSON.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                operator: { type: Type.STRING },
                type: { type: Type.STRING },
                departure: { type: Type.STRING },
                arrival: { type: Type.STRING },
                duration: { type: Type.STRING },
                price: { type: Type.NUMBER },
                rating: { type: Type.NUMBER },
                seatsLeft: { type: Type.NUMBER }
              },
              required: ["id", "operator", "type", "departure", "arrival", "duration", "price", "rating", "seatsLeft"]
            }
          }
        }
      });
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Bus search failed:", error);
      return [];
    }
  }
};
