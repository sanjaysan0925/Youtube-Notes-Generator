
import { GoogleGenAI, Type } from "@google/genai";
import { NoteData } from "../types";

export const generateNotesFromVideo = async (videoUrl: string): Promise<NoteData> => {
  // Use process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this YouTube video URL: ${videoUrl}. 
    Provide comprehensive, structured study notes. 
    Focus on academic/professional quality.`,
    config: {
      // Removed googleSearch because response is parsed as JSON, following grounding guidelines
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the video or topic" },
          summary: { type: Type.STRING, description: "A high-level summary of the video content" },
          keyTakeaways: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of critical points or insights"
          },
          detailedNotes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                heading: { type: Type.STRING },
                content: { type: Type.STRING }
              },
              required: ["heading", "content"]
            }
          },
          conclusion: { type: Type.STRING, description: "Closing thoughts or action items" }
        },
        required: ["title", "summary", "keyTakeaways", "detailedNotes", "conclusion"]
      }
    }
  });

  // Access .text property directly as it is a getter, not a method
  if (!response.text) {
    throw new Error("Failed to generate content from Gemini API");
  }

  try {
    const data: NoteData = JSON.parse(response.text.trim());
    return data;
  } catch (err) {
    console.error("JSON Parse Error:", err, response.text);
    throw new Error("Could not parse AI response. Please try again.");
  }
};
