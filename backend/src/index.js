import express, { application, json } from "express";
import {connectDB} from "./lib/db.js";
import { clerkMiddleware } from '@clerk/express';
import cors from "cors"
import {config} from "dotenv";

import fs from "fs";
import path from "path";
import clerkWebhook from './webhooks/clerk.webhook.js'
import job from './lib/cron.js';


config()
const app = express();
const PORT = process.env.PORT;
const FrontEnd_url = process.env.FRONTEND_URI
const publicDir = path.join(process.cwd(), "public");


app.use('/api/webhooks/clerk', express.raw({type: 'application/json'}), clerkWebhook)

app.use(cors({origin:FrontEnd_url, Credentials: true}))
app.use(express.json());
app.use(clerkMiddleware())



app.get("/health", (req,res)=>{
    res.status(200).json({ok: true})
})




if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));

    app.get("/{*any}", (req, res, next) => {
        res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
    });
}

app.listen(PORT,()=>{
    connectDB()
    console.log(`server is running on port ${PORT}`)
    if(process.env.NODE_ENV==='production'){
        job.start();
    }  
})