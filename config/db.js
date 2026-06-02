

const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return;
    }

    await mongoose.connect("mongodb+srv://manishaenterprises059_db_user2:manishaen02@cluster0.ywkcn0h.mongodb.net/app");

    console.log("MongoDB Connected");
  } catch (err) {
    console.log("Mongo Error:", err);
    throw err;
  }
};

module.exports = connectToDb;
