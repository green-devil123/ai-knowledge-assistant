import express from "express";
import dotenv from "dotenv";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

import uploadRouter from "./route/upload.js";
import queryRouter from "./route/query.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer({ dest: path.join(__dirname, "../uploads") });

app.use(express.json());

// Attach multer upload instance and shared state to app locals so routes can use them
app.locals.upload = upload;
app.locals.vectorStore = null;
app.locals.retriever = null;

app.use("/api", uploadRouter);
app.use("/api", queryRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`RAG server running on port ${PORT}`));

export default app;
app.listen(3000, () =>
  console.log("RAG server running")
);