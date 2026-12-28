import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";


if(!process.env.GOOGLE_API_KEY) {
    throw new Error('GOOGLE_API_KEY environment variable is not defined');
}

if(!process.env.EMBEDDING_MODEL) {
    throw new Error('EMBEDDING_MODEL environment variable is not defined');
}

if(!process.env.GEMINI_CHAT_MODEL) {
    throw new Error('GEMINI_CHAT_MODEL environment variable is not defined');
}

export const embeddings = new GoogleGenerativeAIEmbeddings({
    model: process.env.EMBEDDING_MODEL,
});

export const llm = new ChatGoogleGenerativeAI({ model: process.env.GEMINI_CHAT_MODEL });