
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const supabase = require("./src/config/supabase");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./src/routes/auth");
const movieRoutes = require("./src/routes/movies");
const profileRoutes = require("./src/routes/profiles");
const userRoutes = require("./src/routes/user");
const adminRoutes = require("./src/routes/admin");

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

// Existing MongoDB application APIs
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  }),
  authRoutes
);

app.use("/api/movies", movieRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "StreamFlix API"
  });
});

// Supabase connection test
app.get("/api/supabase-test", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("movies")
      .select("*")
      .limit(1);

    if (error) {
      return res.status(500).json({
        status: "failed",
        message: error.message
      });
    }

    res.json({
      status: "success",
      message: "Supabase connected successfully!",
      data
    });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      message: error.message
    });
  }
});

// Retrieve movies from Supabase PostgreSQL
app.get("/api/supabase-movies", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("movies")
      .select("*");

    if (error) {
      return res.status(500).json({
        status: "failed",
        message: error.message
      });
    }

    res.json({
      status: "success",
      count: data.length,
      movies: data
    });
  } catch (error) {
    res.status(500).json({
      status: "failed",
      message: error.message
    });
  }
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);

  res.status(500).json({
    message: "Server error. Check the backend terminal."
  });
});

// Start server
const port = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`API ready at http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
