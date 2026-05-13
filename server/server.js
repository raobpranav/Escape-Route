import express from "express";

import cors from "cors";

const app = express();

app.use(cors());

app.use(express.json());

/* ---------------- CHAT ---------------- */

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await fetch(
      "http://127.0.0.1:11434/api/generate",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          model: "mistral",

          prompt: `
You are a supportive AI recovery assistant.

User:
${message}
          `,

          stream: false,
        }),
      }
    );

    const data =
      await response.json();

    res.json({
      reply:
        data.response,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      reply:
        "AI connection failed.",
    });
  }
});

/* ---------------- ANALYZE ---------------- */

app.post(
  "/analyze",
  async (req, res) => {
    try {
      const { text } =
        req.body;

      console.log(
        "Journal received:",
        text
      );

      const response =
        await fetch(
          "http://127.0.0.1:11434/api/generate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              model:
                "mistral",

              prompt: `
Analyze this journal emotionally.

Respond ONLY in valid JSON.

{
  "emotion": "Stable",
  "riskScore": 10,
  "summary": "Short summary",
  "copingSuggestions": [
    "Suggestion 1",
    "Suggestion 2"
  ],
  "calmingActivities": [
    "Activity 1",
    "Activity 2"
  ]
}

Journal:
${text}
              `,

              stream: false,
            }),
          }
        );

      const data =
        await response.json();

      console.log(
        "OLLAMA RAW:",
        data.response
      );

      let raw =
        data.response
          .replace(
            /```json/g,
            ""
          )
          .replace(
            /```/g,
            ""
          )
          .trim();

      let parsed;

      try {
        parsed =
          JSON.parse(raw);
      } catch (
        parseError
      ) {
        console.error(
          "JSON PARSE FAILED"
        );

        parsed = {
          emotion:
            "Neutral",

          riskScore: 20,

          summary:
            raw,

          copingSuggestions:
            [
              "Take deep breaths",
              "Talk to someone trusted",
            ],

          calmingActivities:
            [
              "Meditation",
              "Walking",
            ],
        };
      }

      res.json(parsed);
    } catch (error) {
      console.error(
        "ANALYZE ERROR:",
        error
      );

      res.status(500).json({
        emotion:
          "Unknown",

        riskScore: 0,

        summary:
          "Local AI unavailable.",

        copingSuggestions:
          [],

        calmingActivities:
          [],
      });
    }
  }
);

app.listen(3001, () => {
  console.log(
    "Server running on port 3001"
  );
});