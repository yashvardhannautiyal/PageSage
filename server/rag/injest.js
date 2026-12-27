import {readFileSync} from "fs";
import {PDFParse} from "pdf-parse";
import {Document} from "@langchain/core/documents";
import {RecursiveCharacterTextSplitter} from "@langchain/textsplitters";
import {vectorStore} from "./vectorStore.js";


export async function ingestPdf(filePath, userId, documentId){
    //1. read the pdf
    const parser = new PDFParse({data: await readFileSync(filePath)});
    let result;

    try{
        result = await parser.getText();
    }
    finally{
        await parser.destroy();
    }

    // 2. one document per page, so we keep page numbers
    const pages = result.pages
    .filter((p) => p.text.trim())
    .map((p) => new Document({
        pageContent: p.text,
        metaData: {userId, documentId, pageNumber: p.num},
    }));

    if(!pages.length){
        throw new Error("No text found in pdf");
    }

    //3. split into chunks
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });

    const docs = await splitter.splitDocuments(pages);

    //4. embed chunks and store in db
    await vectorStore.addDocumnets(docs);
    return docs.length;
}