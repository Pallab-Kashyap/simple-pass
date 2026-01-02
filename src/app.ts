import Express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express"

dotenv.config();

const app = Express();

app.use(Express.json());
app.use(cors(
    {origin: process.env.CLIENT_URL || "*"}
));

app.use(clerkMiddleware())

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.get("/health", (req, res) => {
    res.status(200).send("OK");
});

export default app;

