const express      = require("express");
const helmet       = require("helmet");
const cors         = require("cors");
const morgan       = require("morgan");
const cookieParser = require("cookie-parser");

const { CLIENT_ORIGIN, NODE_ENV, IS_RENDER } = require("./config/env");
const { defaultLimiter }          = require("./middleware/rateLimiter");
const routes                      = require("./routes/index");
const notFound                    = require("./middleware/notFound");
const errorHandler                = require("./middleware/errorHandler");

const app = express();

// Render sits behind a reverse proxy — required for real client IPs
// (rate limiting) and for Secure cookies to be honoured.
app.set("trust proxy", 1);

// ── Security ──────────────────────────────────────────────────────────────────
app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow no-origin requests (server-to-server, curl)
      if (!origin) return callback(null, true);
      const allowed = [CLIENT_ORIGIN, ...(IS_RENDER ? [] : ["http://localhost:5173", "http://localhost:5174"])].filter(Boolean);
      if (allowed.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS: origin ${origin} not allowed`));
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

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api", routes);

// ── 404 + error handling ──────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
