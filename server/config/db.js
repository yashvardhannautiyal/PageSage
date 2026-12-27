import dotenv from 'dotenv';
dotenv.config();

import dns from "dns";

//force node.js to use google dns
dns.setServers(["8.8.8.8", "8.8.4.4"]);


import {MongoClient} from 'mongodb';

if(!process.env.MONGO_DB_URI){
    throw new Error('MONGO_DB_URI environment variable is not defined');
}

// connection to Atlas. Scripts call client.close() when they finish, so the program can exit. 
export const client = new MongoClient(process.env.MONGO_DB_URI);

// points to the collection where text and vectors are stored, inside the pagesage database. 
export const chunks = client.db("pagesage").collection("chunks");