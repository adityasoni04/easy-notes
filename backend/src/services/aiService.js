import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

// Initialize genAI at the top level so it is globally available in this file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateEmbedding = async (text) => {
  try {
    // Basic safety: remove extra spaces and newlines
    const cleanText = text.replace(/\n/g, " ").trim(); 

    // Use the genAI instance declared above
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    
    const result = await model.embedContent(cleanText);
    
    return result.embedding.values;
  } catch (error) {
    // This will now catch actual API errors, not reference errors
    console.error("AI Embedding Error:", error);
    throw new Error("Failed to generate AI embedding");
  }
};