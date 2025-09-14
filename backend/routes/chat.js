import express from "express";
import fetch from "node-fetch";
import instructorPrompt from "../prompts/instructor.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { message, provider } = req.body;

  try {
    let responseText = "";

    if (provider === "google") {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${process.env.GOOGLE_MODEL}:generateContent?key=${process.env.GOOGLE_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: instructorPrompt + "\nUser: " + message }]}],
          }),
        }
      );
      const data = await response.json();
      responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Google API error.";
    } else {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL,
          messages: [
            { role: "system", content: instructorPrompt },
            { role: "user", content: message },
          ],
        }),
      });
      const data = await response.json();
      responseText = data?.choices?.[0]?.message?.content || "⚠️ OpenAI API error.";
    }

    res.json({ reply: responseText });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
