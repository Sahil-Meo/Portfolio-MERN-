const express      = require("express");
const helmet       = require("helmet");
const cors         = require("cors");
const morgan       = require("morgan");
const cookieParser = require("cookie-parser");

const { CLIENT_ORIGIN, NODE_ENV, IS_RENDER, IS_VERCEL } = require("./config/env");
const { defaultLimiter }          = require("./middleware/rateLimiter");
const routes                      = require("./routes/index");
const notFound                    = require("./middleware/notFound");
const errorHandler                = require("./middleware/errorHandler");

const app = express();

// Vercel and Render both sit behind reverse proxies
app.set("trust proxy", 1);

// ── Security ──────────────────────────────────────────────────────────────────
app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow no-origin requests (server-to-server, curl, Vercel health checks)
      if (!origin) return callback(null, true);

      const isProduction = IS_RENDER || IS_VERCEL || NODE_ENV === "production";

      const allowed = [
        CLIENT_ORIGIN,
        // Always allow the known frontend domain
        "https://sahilmeo.vercel.app",
        // Allow localhost only outside production
        ...(!isProduction ? ["http://localhost:5173", "http://localhost:5174"] : []),
      ].filter(Boolean);

      if (allowed.includes(origin)) return callback(null, true);
      // Reject with 403 rather than a 500 (CORS error → no response body)
      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ── Logging ───────────────────────────────────────────────────────────────────
app.use(morgan(NODE_ENV === "production" ? "combined" : "dev"));

// ── Body parsing ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// ── Cookie parsing ────────────────────────────────────────────────────────────
app.use(cookieParser());

// ── Rate limiting ─────────────────────────────────────────────────────────────
app.use(defaultLimiter);

// ── Root endpoint (Vercel health / browser confirmation) ─────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api", routes);

// ── 404 + error handling ──────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
