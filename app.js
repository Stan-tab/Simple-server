import express from "express";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: "./main.env" });
const app = express();

const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/pages/index.html");
});

app.get("/contact", (req, res) => {
    res.sendFile(__dirname + "/pages/contact.html");
});

app.get("/about", (req, res) => {
    res.sendFile(__dirname + "/pages/about.html");
});

app.get("/{*splat}", (req, res) => {
    res.sendFile(__dirname + "/pages/404.html");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
