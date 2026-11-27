const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");
const chatRoutes = require("./routes/chatRoutes");

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Trust proxy for reverse proxies (Render, Heroku, etc.) to get correct IP for rate limiting
app.set("trust proxy", 1);

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://img.freepik.com", "https://images.unsplash.com"],
      connectSrc: ["'self'", "https://api.github.com"],
    },
  },
}));

app.use(express.json({ limit: "50kb" })); // Allow multi-turn chat history while preventing DOS

// Configure CORS securely
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(",") 
  : [
      "http://localhost:5173", 
      "http://localhost:3000",
      "https://mit-portfolio.onrender.com",
      process.env.RENDER_EXTERNAL_URL
    ].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps, curl, or same-origin static requests)
    if (!origin) return callback(null, true);
    
    const isAllowed = allowedOrigins.includes(origin) || origin.endsWith(".onrender.com") || origin.endsWith(".vercel.app");
    if (isAllowed || process.env.NODE_ENV !== "production") {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Apply CORS specifically to API routes
app.use("/api", cors(corsOptions));

// Health Check Route & Keep-Alive Self-Ping (to prevent Render free tier from sleeping)
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

const RENDER_EXTERNAL_URL = process.env.RENDER_EXTERNAL_URL || "https://mit-portfolio.onrender.com";
if (process.env.NODE_ENV === "production" && RENDER_EXTERNAL_URL && !process.env.VERCEL) {
  const pingInterval = 10 * 60 * 1000; // 10 minutes
  setInterval(async () => {
    try {
      await fetch(`${RENDER_EXTERNAL_URL}/api/health`);
      console.log(`[Keep-Alive] Self-pinged ${RENDER_EXTERNAL_URL}/api/health successfully.`);
    } catch (err) {
      console.error(`[Keep-Alive] Ping error:`, err.message);
    }
  }, pingInterval);
}

// Rate Limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { error: "Too many requests from this IP, please try again after 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/", apiLimiter);

// Routes
app.use("/api/contact", contactRoutes);
app.use("/api/chat", chatRoutes);

// GitHub Stats Proxy with Backend Caching (30 minutes)
let githubCache = {
  data: null,
  timestamp: 0
};

app.get("/api/github/stats", async (req, res, next) => {
  const cacheDuration = 30 * 60 * 1000; // 30 minutes
  const now = Date.now();

  if (githubCache.data && (now - githubCache.timestamp < cacheDuration)) {
    return res.json(githubCache.data);
  }

  try {
    const headers = {
      "User-Agent": "mitbhavsaar-portfolio-backend"
    };
    if (process.env.GITHUB_TOKEN) {
      headers["Authorization"] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const [profileRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/mitbhavsaar", { headers }),
      fetch("https://api.github.com/users/mitbhavsaar/repos?sort=updated&per_page=6", { headers })
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API Error: Profile: ${profileRes.status}, Repos: ${reposRes.status}`);
    }

    const profileData = await profileRes.json();
    const reposData = await reposRes.json();

    const statsData = {
      user: {
        public_repos: profileData.public_repos,
        followers: profileData.followers,
        following: profileData.following,
        html_url: profileData.html_url
      },
      repos: reposData.map(repo => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count
      }))
    };

    githubCache.data = statsData;
    githubCache.timestamp = now;

    res.json(statsData);
  } catch (error) {
    console.error("❌ GitHub Stats Proxy Error:", error.message);
    if (githubCache.data) {
      console.warn("⚠️ Serving stale GitHub cache due to API error");
      return res.json(githubCache.data);
    }
    next(error);
  }
});

// In standalone/local mode, serve built frontend static files
if (!process.env.VERCEL) {
  app.use(express.static(path.join(__dirname, "../dist")));

  // Explicit 404 handler for static assets to avoid serving index.html as CSS/JS
  app.use("/assets", (req, res) => {
    res.status(404).send("Asset not found");
  });

  // Catch-all route to serve React's index.html for SPA routing
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../dist", "index.html"));
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Global Error Handler:", err.message);
  res.status(err.status || 500).json({
    success: false,
    error: process.env.NODE_ENV === "production" ? "Server Error" : err.message,
  });
});

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;
