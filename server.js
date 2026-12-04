const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();

app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        reply: "कृपया अपना सवाल लिखें।"
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      instructions: "You are SADAF AI. Reply helpfully in Hindi or Urdu.",
      input: message.slice(0, 4000)
    });

    res.json({ reply: response.output_text });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      reply: "माफ़ कीजिए, अभी जवाब नहीं मिल पाया।"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("SADAF AI is running on port " + PORT);
});
