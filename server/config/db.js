const mongoose = require("mongoose");

const connectPrimaryDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI_PRIMARY);
    console.log("Primary MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectPrimaryDB;