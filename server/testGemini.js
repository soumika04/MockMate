require("dotenv").config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

async function testGemini() {
  try {
    console.log("API Key loaded:", GEMINI_API_KEY ? "YES ✅" : "NO ❌");

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Say hello and confirm API is working",
              },
            ],
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("❌ Error:", response.status, data);
      return;
    }

    console.log(
      "\n✅ Gemini Response:\n",
      data.candidates?.[0]?.content?.parts?.[0]?.text,
    );
  } catch (err) {
    console.log("❌ Error:", err.message);
  }
}

testGemini();
