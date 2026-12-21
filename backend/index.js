import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import dns from "dns";

dotenv.config();
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const app = express();

const  port = process.env.PORT || 5000;

app.use(express.json());

app.get("/",(req,res) =>{
    res.send("Welcome to spendWise backend");
});

const startServer = async()=>{
    try{
        await connectDb();
        app.listen(port,()=>{
        console.log(`Server is running on port ${port}`);
});

    }catch(error){
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};


startServer();
