import mongoose from "mongoose";
import "dotenv/config"

export const ConnectedDB = async (): Promise<void> => {
  const MONGODB_URL = process.env.MONGODB_URL;
  if (!MONGODB_URL) {
    console.error("Missing mongodb_url in env");
    throw new Error("Missing in mongodb");
  }
  try {
    await mongoose.connect(MONGODB_URL);
    console.log("ConnectedDB");
  } catch (err: unknown) {
    console.log("An error occurred");
    throw err;
  }
};
