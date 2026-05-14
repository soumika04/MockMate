// This file defines what an "Interview Session" looks like in our database
// Every time a user completes an interview, one document is saved here

const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  // Which user completed this interview
  // This links the interview to a specific user in the Users collection
  userId: {
    type: mongoose.Schema.Types.ObjectId, // Special ID type that links to another collection
    ref: "User", // Refers to the "User" model
    required: true,
  },

  // What category was the interview (e.g., "MERN Stack", "Java", "HR")
  category: {
    type: String,
    required: true,
  },

  // Array of questions that were asked in this session
  // Each question is a string (text)
  questions: [String],

  // Array of answers the user gave
  // Each answer is a string
  answers: [String],

  // AI feedback for each answer - stored as an array of objects
  feedback: [
    {
      score: Number, // Score out of 10 for this answer
      strength: String, // What was good about the answer
      weakness: String, // What was missing
      suggestion: String, // How to improve
    },
  ],

  // Overall average score for the entire interview session
  averageScore: {
    type: Number,
    default: 0,
  },

  // Date when this interview was taken
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Interview", interviewSchema);
