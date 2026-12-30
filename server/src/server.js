
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config();

const app = express();
app.use(cookieParser());

// Middleware
app.use(express.json());

app.use("/api/auth",  authRoutes);
app.use("/api/jobs", jobRoutes);

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Health check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Campus Connect API is running",
  });
});

const PORT = process.env.PORT || 5000;

// Start application
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
