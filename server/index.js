import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import {answer} from "./rag/answer.js";

const app = express();
app.use(express.json());

app.post("/api/ask", async(req, res) =>{
    const question = req.body?.question.trim();
    if(!question){
        return res.status(400).json({error: "Question is required"});   
    }

    try{
        //temporary ID until we implement user authentication
        res.json(await answer(question, "test-user", "python-notes"));
    }catch(err){
        console.error(err);
        res.status(500).json({error: "Internal server error"});
    }
});

app.listen(5000, () =>{
    console.log("Server on http://localhost:5000");
});