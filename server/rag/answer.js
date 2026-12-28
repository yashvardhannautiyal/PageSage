import { llm } from "../config/models.js";
import {retrieve} from "./retrieve.js";

const CONTEXT_CHUNKS = 5;

export async function answer(question, userId, documentId){
    const hits = (await retrieve(question, userId, documentId))
                  .slice(0, CONTEXT_CHUNKS);
    
    if(!hits.length){
        return {answer : "No matching content found.",
                page: null,
        };
    }

    const context = hits.map((h) => h.pageContent).join("\n---\n");

    const response = await llm.invoke([
      ["system", `You have to behave like a Python Expert.
        You will be given a context of relevant information and a user question.
        Your task is to answer the user's question based ONLY on the provided context.
        If the answer is not in the context, you must say "I could not find the answer in the provided document."
        Keep your answers clear, concise, and educational.
    
        Context: ${context} `],
        ["human", question],
    ]);

    return {answer: response.text, page: hits[0].metadata.pageNumber};
}