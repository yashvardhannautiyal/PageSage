import {injestPdf} from "./rag/injestPdf.js";
import {client} from "./config/db.js";

try{
    const count = await injestPdf("./Python-notes.pdf", "testuser", "text-pdf");
    console.log("Sotred chunks: ", count);
} catch (error) {
    console.error("Error ingesting PDF: ", error);
}
finally{
    await client.close();
}