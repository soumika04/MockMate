// This file defines what a "User" looks like in our database
// Think of this as a form/template for every user we store

const mongoose = require("mongoose");

// Schema = the structure/template of the data
const userSchema = new mongoose.Schema({
  // User's full name
  name: {
    type: String,
    required: true, // This field is compulsory
    trim: true, // Removes extra spaces
  },

  // User's email - must be unique, no two users with same email
  email: {
    type: String,
    required: true,
    unique: true, // No duplicate emails allowed
    lowercase: true, // Always store email in lowercase
  },

  // User's password - will be stored as encrypted text
  password: {
    type: String,
    required: true,
  },

  // Automatically save the date when user account was created
  createdAt: {
    type: Date,
    default: Date.now, // Automatically set to current date/time
  },
});

// Create and export the model
// "User" will become the collection name "users" in MongoDB
module.exports = mongoose.model("User", userSchema);
