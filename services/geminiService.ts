
import { GoogleGenAI, Type } from "@google/genai";
import type { RecognitionResult } from '../types';

const MODEL_NAME = "gemini-2.5-flash";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    animal: {
      type: Type.OBJECT,
      properties: {
        commonName: { type: Type.STRING, description: "Common name of the animal." },
        scientificName: { type: Type.STRING, description: "Scientific name of the animal." },
        habitat: { type: Type.STRING, description: "Typical habitat of the animal." },
        diet: { type: Type.STRING, description: "Primary diet of the animal." },
        lifespan: { type: Type.STRING, description: "Average lifespan of the animal." },
        conservationStatus: { type: Type.STRING, description: "Conservation status (e.g., Endangered)." },
        funFact: { type: Type.STRING, description: "An interesting fact about the animal." },
        confidence: { type: Type.STRING, description: "Confidence of the identification (High, Medium, or Low)." },
      },
      required: ["commonName", "scientificName", "habitat", "diet", "lifespan", "conservationStatus", "funFact", "confidence"],
    },
    error: {
      type: Type.STRING,
      description: "An error message if no animal is confidently identified."
    }
  }
};

export const identifyAnimalAndGetData = async (base64Image: string, mimeType: string): Promise<RecognitionResult> => {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };

    const textPart = {
      text: `
        Identify the primary animal in this image.
        Provide a confidence level for your identification (High, Medium, Low).
        If you can identify an animal with at least 'Low' confidence, provide detailed information.
        If you cannot identify any animal or your confidence is extremely low, respond with an error message.
        Follow the provided JSON schema precisely.
      `,
    };

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text.trim();
    const result: RecognitionResult = JSON.parse(jsonString);

    if (result.error && !result.animal) {
       return { error: result.error };
    }
    
    if (result.animal) {
        return { animal: result.animal };
    }

    return { error: 'Could not parse the response from the AI model.' };

  } catch (error) {
    console.error("Error in Gemini API call:", error);
    if (error instanceof Error) {
        return { error: `An unexpected error occurred: ${error.message}` };
    }
    return { error: "An unexpected error occurred. Please check the console for details." };
  }
};
