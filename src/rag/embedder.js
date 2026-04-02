import dotenv from "dotenv";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

// Load .env when this module is imported (harmless if already loaded).
dotenv.config();

// Ensure a visible fallback so the rest of the app has a predictable value.
if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "Warning: GEMINI_API_KEY is not set in environment; using placeholder. Replace with your real key in .env or environment."
  );
  process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || "REPLACE_WITH_YOUR_GEMINI_API_KEY";
}

export const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GEMINI_API_KEY,
  model: "embedding-001",
});