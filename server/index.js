import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { chatWithGemini, getQueueRecommendation } from "./gemini.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Serve static React build
app.use(express.static(path.join(__dirname, "../client/dist")));

// --- API Routes ---

// Live venue status (simulated with slight randomization)
app.get("/api/status", (req, res) => {
  const baseAttendance = 38400;
  const fluctuation = Math.floor(Math.random() * 800) - 400;
  const attendance = Math.min(45000, Math.max(36000, baseAttendance + fluctuation));

  const baseWait = 14;
  const waitFluctuation = Math.floor(Math.random() * 6) - 3;
  const avgWait = Math.max(4, baseWait + waitFluctuation);

  const alertCount = 3 + Math.floor(Math.random() * 4);
  const gatesOpen = [3, 4, 5][Math.floor(Math.random() * 3)];

  res.json({
    attendance,
    maxCapacity: 45000,
    avgWait,
    alertCount,
    gatesOpen,
    totalGates: 5,
    timestamp: new Date().toISOString(),
  });
});

// AI Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const reply = await chatWithGemini(messages.slice(-10));
    res.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({
      error: "Failed to process chat request",
      reply: "I'm having trouble connecting right now. Please try again in a moment.",
    });
  }
});

// AI Queue Recommendation
app.post("/api/queue-recommendation", async (req, res) => {
  try {
    const { queueName, waitTime, peopleCount } = req.body;
    if (!queueName) {
      return res.status(400).json({ error: "Queue name is required" });
    }

    const recommendation = await getQueueRecommendation(queueName, waitTime, peopleCount);
    res.json({ recommendation });
  } catch (error) {
    console.error("Queue recommendation error:", error);
    res.status(500).json({
      error: "Failed to get recommendation",
      recommendation: "Unable to generate recommendation at this time. Try Gate B for the shortest wait.",
    });
  }
});

// SPA fallback — serve React app for all non-API routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

app.listen(PORT, () => {
  console.log(`🏟️  ArenaIQ server running on port ${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`   Gemini API: ${process.env.GEMINI_API_KEY ? "✅ configured" : "❌ not set"}`);
});
