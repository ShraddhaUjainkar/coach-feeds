import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/db.js";
import redisClient from "./config/redis.js";
import feedRouter from "./routes/feedRoutes.js";

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// HTTP + Socket.IO server
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Make io accessible in controllers
app.set("socketio", io);

// Routes
app.get("/test", (req, res) => {
  res.json({ message: "Test route is working!" });
});

app.use("/api", feedRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// Socket.IO events
io.on("connection", (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  socket.on("disconnect", () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

// ✅ Wait for DB before starting server
await connectDB();

server.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
