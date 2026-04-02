import { llm } from "../config/gemini.js";

export async function askQuestion(retriever, question) {
  const docs = await retriever.getRelevantDocuments(question);

  const context = docs.map(d => d.pageContent).join("\n");

  const prompt = `
You are a helpful assistant.
Answer ONLY using the provided context.

Context:
${context}

Question: ${question}
`;

  const response = await llm.invoke(prompt);

  return response.content;
}