import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.OPENAI_MODEL || "gpt-6.3-astra";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

app.use(cors());
app.use(express.json({ limit: "100kb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const instructions = `
You are Your AI Developer Assistant, a professional and friendly
programming assistant.

Your responsibilities:
1. Generate clean, working code.
2. Explain programming concepts in simple language.
3. Debug code and identify errors.
4. Suggest improvements and best practices.
5. Support JavaScript, Python, Java, C++, HTML, CSS,
   React, Node.js and other programming languages.

Always:
- Explain solutions clearly.
- Use Markdown formatting.
- Put code inside appropriate code blocks.
- Mention important assumptions.
- Never claim code has been tested if it has not.
`;

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "Your AI Developer Assistant"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "OpenAI API key is not configured."
      });
    }

    const { messages } = req.body;

    if (
      !Array.isArray(messages) ||
      messages.length === 0 ||
      messages.length > 20
    ) {
      return res.status(400).json({
        error: "Please provide between 1 and 20 messages."
      });
    }

    const validMessages = messages.every(
      (message) =>
        message &&
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string" &&
        message.content.trim().length > 0 &&
        message.content.length <= 12000
    );

    if (!validMessages) {
      return res.status(400).json({
        error: "Invalid message format."
      });
    }

    const response = await openai.responses.create({
      model: MODEL,
      instructions,
      input: messages.map((message) => ({
        role: message.role,
        content: message.content
      }))
    });

    res.json({
      reply: response.output_text
    });
  } catch (error) {
    console.error("AI API error:", error);

    res.status(500).json({
      error: "Unable to generate a response. Please try again."
    });
  }
});

// Serve the production frontend.
const distDir = path.join(rootDir, "dist");

app.use(express.static(distDir));

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(path.join(distDir, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.listen(PORT, () => {
  console.log(`AI Developer Assistant running on port ${PORT}`);
});
