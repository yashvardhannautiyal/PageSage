import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { vectorStore } from "./vectorStore.js";
import { embeddings } from "../config/models.js";

export async function injestPdf(filePath, userId, documentId) {
  const parser = new PDFParse({ data: await readFile(filePath) });
  let result;
  try {
    result = await parser.getText();
  } finally {
    await parser.destroy();
  }

  //page numbers start at 1, so we need to add 1 to the index
  const pages = result.pages
    .filter((p) => p.text.trim())
    .map(
      (p) =>
        new Document({
          pageContent: p.text,
          metadata: { userId, documentId, pageNumber: p.num },
        }),
    );
  if (!pages.length) throw new Error("No text found in PDF");

  //text splitter to break the pages into smaller chunks for better embedding
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const docs = await splitter.splitDocuments(pages);

  //storing in a batch of 50 to avoid rate limit issues with OpenAI embeddings
  for (let i = 0; i < docs.length; i += 50) {
    const batch = docs.slice(i, i + 50);
    const vectors = await embeddings.embedDocuments(
      batch.map((d) => d.pageContent),
    );
    if (vectors.some((v) => !v?.length)) {
      throw new Error("Empty embeddings, probably a rate limit");
    }
    await vectorStore.addVectors(vectors, batch);
    console.log(`Stored ${i + batch.length}/${docs.length}`);
    if (i + 50 < docs.length) await new Promise((r) => setTimeout(r, 60000));
  }

  return docs.length;
}
