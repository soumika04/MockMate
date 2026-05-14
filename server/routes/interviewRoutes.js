const express = require("express");
const router = express.Router();

const {
  generateQuestions,
  evaluateAnswer,
  saveInterview,
  getHistory,
} = require("../controllers/interviewController");

// IMPORTANT: /history must come BEFORE any route with :id parameter
// otherwise Express thinks "history" is an ID value

router.get("/history", getHistory);
router.post("/generate-questions", generateQuestions);
router.post("/evaluate-answer", evaluateAnswer);
router.post("/save", saveInterview);

module.exports = router;
