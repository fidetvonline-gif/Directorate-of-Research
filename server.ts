import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import fetch from "node-fetch";

interface StoredSubmission {
  id: string;
  type: "contact" | "donor";
  createdAt: string;
  payload: Record<string, string>;
}

function recordSubmission(type: "contact" | "donor", payload: Record<string, string>): string {
  const referenceId = `DRID-${type === "contact" ? "MSG" : "GIV"}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  try {
    const tmpDir = path.resolve(process.cwd(), "tmp");
    if (!fs.existsSync(tmpDir)) {
      fs.mkdirSync(tmpDir, { recursive: true });
    }
    const filePath = path.join(tmpDir, "submissions.json");
    let existing: StoredSubmission[] = [];
    if (fs.existsSync(filePath)) {
      try {
        existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
    }
    existing.push({
      id: referenceId,
      type,
      createdAt: new Date().toISOString(),
      payload,
    });
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to write submission record:", err);
  }
  return referenceId;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const rootDir = process.cwd();
  const publicPath = path.resolve(rootDir, "public");
  const distPath = path.resolve(rootDir, "dist");

  if (fs.existsSync(publicPath)) {
    app.use(express.static(publicPath));
  }

  // Standalone Contact Inquiry API
  app.post("/api/contact", (req, res) => {
    try {
      const name = String(req.body?.name ?? req.body?.["your-name"] ?? "").trim();
      const email = String(req.body?.email ?? req.body?.["your-email"] ?? "").trim();
      const phone = String(req.body?.phone ?? req.body?.Phone ?? "").trim();
      const subject = String(req.body?.subject ?? req.body?.["your-subject"] ?? "").trim();
      const message = String(req.body?.message ?? req.body?.["your-message"] ?? "").trim();

      if (!name || !email || !subject || !message) {
        return res.status(400).json({
          success: false,
          message: "Please complete all required fields before submitting.",
        });
      }

      if (!isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address.",
        });
      }

      const referenceId = recordSubmission("contact", { name, email, phone, subject, message });

      return res.status(200).json({
        success: true,
        referenceId,
        message: "Your inquiry has been received by the Directorate.",
      });
    } catch (error) {
      console.error("Contact submission error:", error);
      return res.status(500).json({
        success: false,
        message: "We couldn't submit your message right now. Please try again.",
      });
    }
  });

  // Standalone Donor Pledge API
  app.post("/api/donor", (req, res) => {
    try {
      const name = String(req.body?.name ?? req.body?.["your-name"] ?? "").trim();
      const email = String(req.body?.email ?? req.body?.["your-email"] ?? "").trim();
      const phone = String(req.body?.phone ?? req.body?.Phone ?? "").trim();
      const designation = String(req.body?.designation ?? "General Endowment").trim();
      const amount = String(req.body?.amount ?? "").trim();

      if (!name || !email || !amount || Number(amount) <= 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide your name, email, and a valid contribution amount.",
        });
      }

      if (!isValidEmail(email)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address.",
        });
      }

      const referenceId = recordSubmission("donor", { name, email, phone, designation, amount });

      return res.status(200).json({
        success: true,
        referenceId,
        message: "Thank you for your pledge. Our development office will follow up shortly.",
      });
    } catch (error) {
      console.error("Donor submission error:", error);
      return res.status(500).json({
        success: false,
        message: "We couldn't record your pledge right now. Please try again.",
      });
    }
  });

  // Academic Paper Search Proxy (Semantic Scholar)
  app.get("/api/search/semantic-scholar", async (req, res) => {
    try {
      const query = req.query.query as string;
      if (!query) {
        return res.status(400).json({ error: "Query parameter is required" });
      }

      let response;
      let retries = 0;
      const MAX_RETRIES = 2;

      while (retries <= MAX_RETRIES) {
        response = await fetch(
          `https://api.semanticscholar.org/graph/v1/paper/search?query=${encodeURIComponent(query)}&fields=title,authors,year,url,abstract,publicationDate`
        );
        if (response.status === 429 && retries < MAX_RETRIES) {
          retries++;
          await new Promise((resolve) => setTimeout(resolve, Math.pow(2, retries) * 1000));
          continue;
        }
        break;
      }

      if (!response || !response.ok) {
        return res.json({ data: [] });
      }

      const text = await response.text();
      try {
        const data = JSON.parse(text);
        return res.json(data);
      } catch {
        return res.json({ data: [] });
      }
    } catch {
      return res.json({ data: [] });
    }
  });

  // Vite middleware for development or static dist for production
  if (process.env.NODE_ENV !== "production") {
    try {
      const { createServer } = await import("vite");
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } catch (e) {
      console.error("Vite server failed to start:", e);
    }
  } else {
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
    }
    app.get("*", (_req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Application not built or index.html missing.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical server failure:", err);
  process.exit(1);
});
