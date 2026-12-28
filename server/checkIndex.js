import { client, chunks } from "./config/db.js";

console.log("Total chunks:", await chunks.countDocuments());
console.log("Matching IDs:", await chunks.countDocuments({
  userId: "test-user",
  documentId: "python-notes",
}));

const sample = await chunks.findOne();
console.log("Vector length:", sample?.embedding?.length);

const indexes = await chunks.listSearchIndexes().toArray();
console.log(JSON.stringify(indexes, null, 2));

await client.close();