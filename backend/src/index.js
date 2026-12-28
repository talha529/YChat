
import express from "express";
import { connectDB } from "./lib/db.js";
import { clerkMiddleware } from "@clerk/express";
import cors from "cors";
import { config } from "dotenv";

import fs from "fs";
import path from "path";
import clerkWebhook from "./webhooks/clerk.webhook.js";
import job from "./lib/cron.js";

config();

const app = express();
const PORT = process.env.PORT || 3000;
const FrontEnd_url = process.env.FRONTEND_URI;
const publicDir = path.join(process.cwd(), "public");

// Clerk webhook - raw body must come before express.json()
app.use(
    "/api/webhooks/clerk",
    express.raw({ type: "application/json" }),
    clerkWebhook
);

// CORS
app.use(cors({
    origin: FrontEnd_url,
    credentials: true
}));

app.use(express.json());
app.use(clerkMiddleware());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({ ok: true });
});

// Static frontend
if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));

    app.get("/{*any}", (req, res, next) => {
        res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
    });
}

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);

            if (process.env.NODE_ENV === "production" && job) {
                job.start();
            }
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
