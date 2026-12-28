import { client, chunks } from "./config/db.js";

try {
  await chunks.createSearchIndex({
    name: "vector_index",
    type: "vectorSearch",
    definition: {
      fields: [
        { type: "vector", path: "embedding", numDimensions: 3072, similarity: "cosine" },
        { type: "filter", path: "userId" },
        { type: "filter", path: "documentId" },
      ],
    },
  });
  console.log("Index creation started");
} finally {
  await client.close();
}