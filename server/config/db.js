require("dotenv").config();
const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI_PRIMARY);
    console.log("Primary MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

module.exports = connectDB;