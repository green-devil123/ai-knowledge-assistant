import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "REPLACE_WITH_YOUR_GEMINI_API_KEY";
console.log(apiKey);
if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
  console.warn(
    "Warning: No GEMINI_API_KEY or GOOGLE_API_KEY set. Using placeholder API key — set a real key in .env or your environment."
  );
}

export const llm = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash-lite-001",
  apiKey,
  temperature: 0.2,
});