import { GoogleGenerativeAI } from "@google/generative-ai";

export const isGeminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());

export function getGeminiModel(
    model = process.env.GEMINI_MODEL?.trim() || "models/gemini-2.5-flash",
) {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not configured");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    return genAI.getGenerativeModel({
        model,
        generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json",
        },
    });
}

