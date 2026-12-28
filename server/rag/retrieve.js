import { vectorStore } from "./vectorStore.js";

export function retrieve(question, userId, documentId) {
  return vectorStore.similaritySearch(question, 5, {
    preFilter: {
      userId: { $eq: userId },
      documentId: { $eq: documentId },
    },
  });
}