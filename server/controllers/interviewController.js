const Interview = require("../models/Interview");
const Groq = require("groq-sdk");

// Initialize Groq client with your API key from .env
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Helper: Call Groq API
const callGroq = async (prompt) => {
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile", // Free and fast model on Groq
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });
  return response.choices[0].message.content;
};

// GENERATE QUESTIONS
const generateQuestions = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    const { category } = req.body;
    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const prompt = `Generate exactly 5 beginner to intermediate level interview questions for the topic: "${category}".

Return ONLY a JSON array of 5 strings (questions), nothing else, no explanation, no markdown.
Example format:
["Question 1?", "Question 2?", "Question 3?", "Question 4?", "Question 5?"]`;

    const aiResponse = await callGroq(prompt);

    // Clean response - remove markdown code fences if present
    const cleaned = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const questions = JSON.parse(cleaned);

    res.json({ questions });
  } catch (error) {
    console.error("Generate Questions Error:", error.message);
    res
      .status(500)
      .json({ message: "Failed to generate questions", error: error.message });
  }
};

// EVALUATE ANSWER
const evaluateAnswer = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    const { question, answer, category } = req.body;
    if (!question || !answer) {
      return res
        .status(400)
        .json({ message: "Question and answer are required" });
    }

    const prompt = `You are an expert technical interviewer evaluating a candidate's answer.

Category: ${category}
Question: ${question}
Candidate's Answer: ${answer}

Evaluate the answer and return ONLY a JSON object in this exact format, no explanation, no markdown:
{
  "score": <number from 1 to 10>,
  "strength": "<what was good about the answer>",
  "weakness": "<what was missing or wrong>",
  "suggestion": "<specific advice to improve>"
}`;

    const aiResponse = await callGroq(prompt);

    const cleaned = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const feedback = JSON.parse(cleaned);

    res.json({ feedback });
  } catch (error) {
    console.error("Evaluate Answer Error:", error.message);
    res
      .status(500)
      .json({ message: "Failed to evaluate answer", error: error.message });
  }
};

// SAVE INTERVIEW
const saveInterview = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    const { category, questions, answers, feedback } = req.body;

    const totalScore = feedback.reduce((sum, f) => sum + f.score, 0);
    const averageScore = parseFloat((totalScore / feedback.length).toFixed(1));

    const interview = new Interview({
      userId: req.session.userId,
      category,
      questions,
      answers,
      feedback,
      averageScore,
    });

    await interview.save();

    res.json({ message: "Interview saved successfully!", averageScore });
  } catch (error) {
    console.error("Save Interview Error:", error.message);
    res.status(500).json({ message: "Failed to save interview" });
  }
};

// GET HISTORY
const getHistory = async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Please login first" });
    }

    const interviews = await Interview.find({
      userId: req.session.userId,
    }).sort({ date: -1 });

    res.json({ interviews });
  } catch (error) {
    console.error("Get History Error:", error.message);
    res.status(500).json({ message: "Failed to fetch history" });
  }
};

module.exports = {
  generateQuestions,
  evaluateAnswer,
  saveInterview,
  getHistory,
};
