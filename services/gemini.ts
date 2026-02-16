
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartVideoInfo = async (url: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract potential metadata (title, artist, possible duration, and description) for this YouTube URL: ${url}. 
      Even if you don't have real-time access, predict the most likely title and creator based on the URL structure or common patterns if it looks like a popular music video. 
      Format the response as JSON with fields: title, author, duration, description.`,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const searchVideos = async (query: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search-like simulation: For the query "${query}", provide 3 realistic YouTube video results (titles and channel names).`,
      config: {
        responseMimeType: "application/json"
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return [];
  }
};
