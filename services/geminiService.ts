
import { GoogleGenAI, Type } from "@google/genai";
import { Habit, GeminiInsight } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIInsights = async (habits: Habit[]): Promise<GeminiInsight> => {
  const habitSummary = habits.map(h => ({
    name: h.name,
    difficulty: h.difficulty,
    completionRate: h.completedDays.length > 0 ? (h.completedDays.length / 30).toFixed(2) : "0"
  }));

  const prompt = `Analyze my daily routine and progress. 
    Focus on my hardest tasks: English Practice (Speaking, Duolingo, Fun English) and Video Editing.
    Data: ${JSON.stringify(habitSummary)}
    
    Provide actionable advice, specific tips for the challenges, and encouragement.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING, description: 'Summary of overall progress' },
            recommendations: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'Actionable tips for the user'
            },
            encouragement: { type: Type.STRING, description: 'A motivational closing' }
          },
          required: ['analysis', 'recommendations', 'encouragement']
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      analysis: "Keep going! Consistency is key to mastering hard skills like Video Editing and English Speaking.",
      recommendations: [
        "Try the 2-minute rule: just start the task for 2 minutes.",
        "Bundle English practice with a fun activity.",
        "Set small milestones for video projects."
      ],
      encouragement: "You're building the future version of yourself every single day."
    };
  }
};
