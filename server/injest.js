import {injestPdf} from "./rag/injestPdf.js";
import {client} from "./config/db.js";

try{
    const count = await injestPdf("./Python-notes.pdf", "test-user", "python-notes");
    console.log("Sotred chunks: ", count);
} catch (error) {
    console.error("Error ingesting PDF: ", error);
}
finally{
    await client.close();
}