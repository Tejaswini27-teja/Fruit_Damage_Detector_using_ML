import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  status: "Healthy" | "Damaged";
  damagePercentage: number;
  description: string;
}

export async function analyzeFruitImage(base64Image: string): Promise<AnalysisResult> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(",")[1],
              },
            },
            {
              text: "Analyze this fruit image. Determine if it is 'Healthy' or 'Damaged'. Provide a damage percentage (0 if healthy, 1-100 if damaged) and a brief description of the findings. Return the result in JSON format with keys: status, damagePercentage, description.",
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return {
      status: result.status || "Healthy",
      damagePercentage: result.damagePercentage || 0,
      description: result.description || "No description available.",
    };
  } catch (error) {
    console.error("Error analyzing fruit:", error);
    throw error;
  }
}
