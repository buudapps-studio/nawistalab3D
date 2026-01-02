
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getAssistantResponse(
    userMessage: string,
    history: ChatMessage[],
    modelContextString: string
  ): Promise<string> {
    try {
      const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      // Add the latest message
      contents.push({
        role: 'user',
        parts: [{ text: userMessage }]
      });

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: contents as any,
        config: {
          systemInstruction: `${SYSTEM_PROMPT}\n\nCURRENT LAB ENVIRONMENT:\n${modelContextString}`,
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
        },
      });

      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "An error occurred while communicating with the medical assistant. Please ensure your models are loaded correctly and try again.";
    }
  }

  async analyzeModel(modelName: string, description: string): Promise<string> {
    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a detailed clinical overview and usage guide for this model in a medical lab setting: ${modelName}. Description: ${description}`,
        config: {
          systemInstruction: SYSTEM_PROMPT,
        },
      });
      return response.text || "Analysis failed.";
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      return "Unable to perform automated analysis at this time.";
    }
  }
}

export const geminiService = new GeminiService();
