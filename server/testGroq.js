require("dotenv").config();

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

async function testGroq() {
  try {
    console.log("Groq Key:", GROQ_API_KEY ? "YES ✅" : "NO ❌");

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content: "Say hello and confirm API is working",
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("❌ Error:", response.status, data);
      return;
    }

    console.log("\n✅ Response:\n", data.choices[0].message.content);
  } catch (err) {
    console.log("❌ Error:", err.message);
  }
}

testGroq();
