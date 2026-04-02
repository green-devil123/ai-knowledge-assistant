export function getRetriever(vectorStore) {
  return vectorStore.asRetriever({
    k: 4, // top relevant chunks
  });
}