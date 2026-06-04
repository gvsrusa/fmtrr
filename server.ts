import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Explicit JSON request body size limitation
app.use(express.json({ limit: "5mb" }));

// Init Google Gen AI lazily or check on first request.
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Reformatting API
app.post("/api/transform", async (req, res) => {
  try {
    const { markdown, channel } = req.body;

    if (!markdown || typeof markdown !== "string") {
      return res.status(400).json({ error: "Markdown content is required as a string." });
    }

    const validChannels = ["ghost", "twitter_thread", "linkedin", "newsletter"];
    if (!channel || !validChannels.includes(channel)) {
      return res.status(400).json({ error: `Invalid channel. Must be one of: ${validChannels.join(", ")}` });
    }

    const ai = getAiClient();

    let systemPrompt = "";
    if (channel === "ghost") {
      systemPrompt = `You are Fmttr's Expert Blog Post formatter. Your task is to transform raw creator markdown into a highly polished, reader-friendly, publish-ready Ghost blog post.
Guidelines:
1. Retain the core content and structure but improve formatting, typography, lists, and visual rhythm.
2. Suggest 3 high-converting title alternatives as custom YAML frontmatter at the very top.
3. Add a brief, catchy post outline or custom "TL;DR" banner block in a blockquote.
4. Ensure header hierarchy is logical (# for title, ## for sections, ### for sub-sections).
5. Output in clean Markdown optimized for publishing.`;
    } else if (channel === "twitter_thread") {
      systemPrompt = `You are Fmttr's Social Thread formatter. Your job is to transform raw markdown content into a highly engaging, readable, and viral Twitter/X Thread.
Guidelines:
1. Divide the content into logical, sequentially numbered tweets (e.g., 1/7, 2/7, ..., 7/7).
2. Each tweet MUST be strictly under 280 characters.
3. The first tweet (1/n) must be an extremely catchy hook that drives click-throughs and retweets.
4. Use line breaks, emojis (sparingly, max 1 or 2 per tweet), and bullet points to create visual scanning.
5. In the final tweet, include a natural Call to Action (CTA) based on the input text.
6. Separate each tweet with a divider line (---) on its own line to make parsing/splitting clean for the frontend.`;
    } else if (channel === "linkedin") {
      systemPrompt = `You are Fmttr's Professional LinkedIn Creator Assistant. Your task is to transform raw markdown into a high-engagement LinkedIn post.
Guidelines:
1. Structure the post for LinkedIn feed readability—frequent line breaks, short paragraphs (1-2 sentences), and punchy points.
2. Start with an arresting single-sentence hook.
3. Convert core insights into a crisp bulleted list of actionable takeaways using high-quality professional emojis or unicode characters.
4. End with a thoughtful, conversation-starting question to drive comments.
5. Suggest 3-5 highly relevant hashtags at the bottom.
6. Provide raw copy that fits LinkedIn's professional, value-driven tone. Do not use complex markdown tags that LinkedIn native feed doesn't parse (such as markdown headers # or blockquotes), instead use CAPS, bold unicode, or clean spacing.`;
    } else if (channel === "newsletter") {
      systemPrompt = `You are Fmttr's Email Newsletter Strategist. Your mission is to convert raw markdown into a friendly, professional, personal, and highly engaging Substack/Email Newsletter.
Guidelines:
1. Tone must be warm, personal, conversational, and direct ("you" and "I").
2. Standard newsletter structure:
   - Greeting & Personal intro touch
   - The Main Digest: Cleanly formatted main content with readable headers & bullet highlights
   - Key Takeaway Box: A bold highlight block
   - CTA / Call for Feedback: Invite readers to reply or share.
3. Format output as readable markdown with beautiful structural elements.`;
    }

    const promptText = `Please transform the following creator markdown into the requested '${channel}' format.
Source Markdown:
---
${markdown}
---`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const outputText = response.text || "Failed to generate converted content.";

    res.json({
      success: true,
      channel,
      output: outputText,
    });
  } catch (error: any) {
    console.error("Error transforming markdown via Gemini:", error);
    res.status(500).json({
      error: error?.message || "An unexpected error occurred during markdown transformation.",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fmttr server running on http://localhost:${PORT}`);
  });
}

startServer();
