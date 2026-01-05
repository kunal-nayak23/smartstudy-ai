const fetch = require("node-fetch");

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const url =
    "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent" +
    `?key=${GEMINI_API_KEY}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("Gemini API error:", data);
    throw new Error("Gemini API request failed");
  }

  return (
    data.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No response generated"
  );
}

module.exports = { callGemini };
