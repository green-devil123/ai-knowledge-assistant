// Lightweight in-memory vector store used for local testing and review.
// It provides an `asRetriever` method returning an object with `getRelevantDocuments(query)`.

export async function createVectorStore(chunks) {
  const docs = chunks.map((text, idx) => ({ id: String(idx), text }));

  function simpleScore(query, text) {
    const qTokens = query.toLowerCase().split(/\W+/).filter(Boolean);
    const tTokens = text.toLowerCase().split(/\W+/).filter(Boolean);
    const tSet = new Set(tTokens);
    let score = 0;
    for (const t of qTokens) if (tSet.has(t)) score++;
    return score;
  }

  const store = {
    docs,
    asRetriever: ({ k = 4 } = {}) => ({
      getRelevantDocuments: async (query) => {
        if (!query) return [];
        const scored = docs
          .map((d) => ({ d, score: simpleScore(query, d.text) }))
          .filter((s) => s.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, k)
          .map((s) => ({ pageContent: s.d.text }));

        // If no scored docs (no overlap), return the first k chunks as fallback
        if (scored.length === 0) {
          return docs.slice(0, k).map((d) => ({ pageContent: d.text }));
        }

        return scored;
      },
    }),
  };

  return store;
}