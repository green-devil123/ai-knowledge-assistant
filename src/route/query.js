import express from "express";
import { askQuestion } from "../rag/qaChain.js";

const router = express.Router();

router.post("/ask", async (req, res, next) => {
  try {
    const retriever = req.app.locals.retriever;
    if (!retriever) return res.status(400).json({ error: "No document indexed yet" });

    const question = req.body.question;
    console.log(question);
    if (!question) return res.status(400).json({ error: "No question provided" });

    const answer = await askQuestion(retriever, question);
    res.json({ answer });
  } catch (e) {
    next(e);
  }
});

export default router;