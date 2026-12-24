import { createServer } from "node:http";
import { sendApplicationNotification } from "./mailer.mjs";

const PORT = Number(process.env.PORT || 10000);
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "";
const allowedOrigins = new Set(
  (process.env.FRONTEND_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);
if (process.env.NODE_ENV !== "production") {
  allowedOrigins.add("http://localhost:5173");
  allowedOrigins.add("http://127.0.0.1:5173");
}

const windows = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;
const MAX_BODY_BYTES = 16 * 1024;

function send(res, status, payload, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  res.end(JSON.stringify(payload));
}

function corsHeaders(origin) {
  if (!origin) return {};
  if (!allowedOrigins.has(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

function rateLimited(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0]) ||
    req.socket.remoteAddress ||
    "unknown";
  const now = Date.now();
  const current = windows.get(ip);
  if (!current || now - current.startedAt >= WINDOW_MS) {
    windows.set(ip, { startedAt: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS;
}

async function readJson(req) {
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > MAX_BODY_BYTES) {
      const error = new Error("Request body too large");
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Invalid JSON");
    error.status = 400;
    throw error;
  }
}

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function insertPublicRecord(table, record) {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    const error = new Error("Backend database configuration is incomplete");
    error.status = 503;
    throw error;
  }

  const headers = {
    apikey: SUPABASE_KEY,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Legacy anon keys are JWTs; current publishable keys are opaque API keys.
  if (!SUPABASE_KEY.startsWith("sb_publishable_")) {
    headers.Authorization = `Bearer ${SUPABASE_KEY}`;
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers,
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(8_000),
  });

  if (!response.ok) {
    // Do not return database internals or submitted personal data to the caller.
    const error = new Error("Database rejected the submission");
    error.status = response.status >= 500 ? 503 : 400;
    throw error;
  }
}

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  const cors = corsHeaders(origin);
  if (cors === null) {
    send(res, 403, { error: "Origin not allowed" });
    return;
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, cors || {});
    res.end();
    return;
  }

  const url = new URL(req.url || "/", "http://localhost");
  if (req.method === "GET" && (url.pathname === "/health" || url.pathname === "/api/health")) {
    send(res, 200, { status: "ok", service: "ghost-group-world-api" }, cors || {});
    return;
  }

  if (req.method !== "POST" || !["/api/inquiries", "/api/applications", "/api/career-interests"].includes(url.pathname)) {
    send(res, 404, { error: "Not found" }, cors || {});
    return;
  }

  if (rateLimited(req)) {
    send(res, 429, { error: "Too many requests. Please try again later." }, cors || {});
    return;
  }

  try {
    const body = await readJson(req);
    const name = cleanText(body?.name, 120);
    const email = cleanText(body?.email, 254);

    if (name.length < 2 || !validEmail(email)) {
      send(res, 400, { error: "A valid name and email address are required." }, cors || {});
      return;
    }

    if (url.pathname === "/api/inquiries") {
      const message = cleanText(body?.message, 5000);
      if (message.length < 10) {
        send(res, 400, { error: "Please provide a longer message." }, cors || {});
        return;
      }
      await insertPublicRecord("inquiries", {
        name,
        email,
        company: cleanText(body?.company, 160),
        subject: cleanText(body?.subject, 180),
        message,
      });
    } else {
      const coverNote = cleanText(body?.cover_note, 5000);
      if (coverNote.length < 10) {
        send(res, 400, { error: "Please provide a short cover note." }, cors || {});
        return;
      }
      const application =
        url.pathname === "/api/applications"
          ? {
              job_id: cleanText(body?.job_id, 64),
              name,
              email,
              phone: cleanText(body?.phone, 40),
              role: cleanText(body?.role, 160),
              portfolio_url: cleanText(body?.portfolio_url, 500),
              cover_note: coverNote,
            }
          : {
              name,
              email,
              phone: cleanText(body?.phone, 40),
              career_path: cleanText(body?.career_path, 200),
              portfolio_url: cleanText(body?.portfolio_url, 500),
              cover_note: coverNote,
            };

      if (
        url.pathname === "/api/applications" &&
        !/^[0-9a-f-]{36}$/i.test(application.job_id)
      ) {
        send(res, 400, { error: "A valid job selection is required." }, cors || {});
        return;
      }
      if (
        url.pathname === "/api/career-interests" &&
        String(application.career_path || "").length < 3
      ) {
        send(res, 400, { error: "A valid career pathway is required." }, cors || {});
        return;
      }

      await insertPublicRecord(
        url.pathname === "/api/applications" ? "applications" : "career_interests",
        application,
      );
      try {
        await sendApplicationNotification({
          ...application,
          role: application.role || application.career_path,
        });
        console.log("Career submission notification email sent.");
      } catch (notificationError) {
        // The application is already safely stored; email failure must not cause duplicate submissions.
        console.error(
          "Career notification email failed:",
          notificationError?.message || "Unknown SMTP error",
        );
      }
    }

    send(res, 201, { ok: true }, cors || {});
  } catch (error) {
    const status = Number(error?.status) || 500;
    send(
      res,
      status,
      { error: status >= 500 ? "Submission could not be saved. Please try again." : error.message },
      cors || {},
    );
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Ghost Group API listening on port ${PORT}`);
});
