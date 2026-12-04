import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let listenersRegistered = false;

export default async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured in environment variables.");
  }

  if (!listenersRegistered) {
    listenersRegistered = true;
    mongoose.connection.on("error", (err) => {
      console.error("MongoDB runtime error:", err.message);
    });
    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected.");
    });
  }

  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("MongoDB Connected");
}
