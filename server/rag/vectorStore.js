import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { chunks } from "../config/db.js";
import { embeddings } from "../config/models.js";

export const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
  collection: chunks,
  indexName: "vector_index",
  textKey: "text",
  embeddingKey: "embedding",
});