import mongoose from "mongoose";
import app from "../src/app.js";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null
  };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;

  return cached.conn;
}

export default async function handler(req, res) {
  try {
    if (!process.env.JWT_SECRET)
      throw new Error("JWT_SECRET is missing");

    await connectDB();

    return app(req, res);

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: err.message
    });
  }
}