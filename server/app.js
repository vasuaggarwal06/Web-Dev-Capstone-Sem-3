const express = require("express");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const cors = require("cors");

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""));

app.use(cors({ origin: allowedOrigins }));

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({ success: true, status: "ok" }));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
