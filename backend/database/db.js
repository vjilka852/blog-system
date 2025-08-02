import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connection = async (username, password) => {
  const DB = process.env.DB;

  try {
    await mongoose.connect(DB, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Error connecting to database:", error);
  }
};

export default connection;
