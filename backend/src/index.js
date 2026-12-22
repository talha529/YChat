import express, { json } from "express";
import {connectDB} from "../lib/db.js";
import { clerkMiddleware } from '@clerk/express';
import cors from "cors"
import {config} from "dotenv";



config()
const app = express();
const PORT = process.env.PORT;
const FrontEnd_url = process.env.FRONTEND_URI

app.use(cors({origin:FrontEnd_url, Credentials: true}))
app.use(express.json())
app.use(clerkMiddleware())



app.get("/health", (req,res)=>{
    res.status(200).json({ok: true})
})


app.listen(PORT,()=>{
    connectDB()
    console.log(`server is running on port ${PORT}`)
})