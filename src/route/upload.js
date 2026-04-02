import express from "express";
import { loadPDF } from "../loader/documentLoader.js";
import { createVectorStore } from "../rag/vectorStore.js";
import { getRetriever } from "../rag/retriever.js";
import { chunkText } from "../utils/chunker.js";

const router = express.Router();

router.post("/upload", async (req, res, next) => {
  try {
    const upload = req.app.locals.upload;
    if (!upload) return res.status(500).send("Upload middleware not configured");

    // run multer single file handler
    upload.single("file")(req, res, async function (err) {
      if (err) return next(err);
      if (!req.file) return res.status(400).send("No file uploaded");
        console.log("path= >",req.file.path)
      const text = await loadPDF(req.file.path);
      const chunks = chunkText(text);

      const vectorStore = await createVectorStore(chunks);
      req.app.locals.vectorStore = vectorStore;
      req.app.locals.retriever = getRetriever(vectorStore);

      res.send("Document indexed successfully");
    });
  } catch (e) {
    next(e);
  }
});

export default router;