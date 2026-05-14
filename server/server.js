// =============================================
// MAIN SERVER FILE - This is where everything starts
// =============================================

// Load environment variables from .env file FIRST
// This must be at the very top
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./config/db");

// Import our route files (we'll create these next)
const authRoutes = require("./routes/authRoutes");
const interviewRoutes = require("./routes/interviewRoutes");

// Create the Express app
const app = express();

// =============================================
// CONNECT TO DATABASE
// =============================================
connectDB();

// =============================================
// MIDDLEWARE - These run on every request
// =============================================

// Allow frontend (React on port 3000) to talk to backend (port 5000)
app.use(
  cors({
    origin: "http://localhost:3000", // Frontend URL
    credentials: true, // Allow cookies/session to be sent
  }),
);

// Allow the server to understand JSON data sent from frontend
app.use(express.json());

// Session setup - this keeps users logged in
app.use(
  session({
    secret: process.env.SESSION_SECRET, // Secret key to sign the session
    resave: false, // Don't save session if nothing changed
    saveUninitialized: false, // Don't save empty sessions
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // Session lasts 24 hours (in milliseconds)
      httpOnly: true, // Prevents JavaScript from accessing the cookie (security)
    },
  }),
);

// =============================================
// ROUTES - These handle different URL paths
// =============================================

// All auth routes start with /api/auth
// Example: /api/auth/login, /api/auth/signup
app.use("/api/auth", authRoutes);

// All interview routes start with /api/interview
// Example: /api/interview/generate-questions
app.use("/api/interview", interviewRoutes);

// Basic test route - visit http://localhost:5000/ to check if server works
app.get("/", (req, res) => {
  res.send("✅ AI Interview Platform Backend is Running!");
});

// =============================================
// START THE SERVER
// =============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
