// This file connects our app to MongoDB database
// We use mongoose library to make this connection easy

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // process.env.MONGO_URI reads the value from your .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // If connection is successful, print this message
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, print the error and stop the app
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Stop the server if DB fails
  }
};

// Export this function so we can use it in server.js
module.exports = connectDB;
