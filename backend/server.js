import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import chatRoute from "./routes/chat.js";

dotenv.config();
const app = express();

// Configure CORS to allow requests from frontend
app.use(cors({
  origin: '*', // Allow all origins in development
  methods: ['GET', 'POST'],
  credentials: false
}));

app.use(express.json());

// Routes
app.use("/api/chat", chatRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
