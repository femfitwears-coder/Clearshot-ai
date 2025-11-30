// server/routes.ts
import type { Express, Request, Response, NextFunction } from "express";
import type { Server } from "http";
import multer from "multer";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { uploadValidation } from "@shared/schema";
import * as path from "path";

/**
 * routes.ts
 * - Handles /api/remove-bg, /api/remove-object, /api/enhance
 * - Uses multer(memory) for uploads, forwards image to external provider
 * - Uses FormData + Blob (Node 18+) to send multipart correctly
 */

// --- Helpers ------------------------------------------------
function validateFileExtension(filename: string): boolean {
  const ext = path.extname(filename).toLowerCase();
  return uploadValidation.allowedExtensions.includes(ext);
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: uploadValidation.maxFileSize,
  },
  fileFilter: (req, file, cb) => {
    if (!uploadValidation.allowedTypes.includes(file.mimetype)) {
      cb(new Error("Invalid file type. Only JPG, PNG, and WEBP are allowed."));
      return;
    }
    if (!validateFileExtension(file.originalname)) {
      cb(new Error("Invalid file extension. Only .jpg, .jpeg, .png, and .webp are allowed."));
      return;
    }
    cb(null, true);
  },
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: "Too many requests, please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

function handleMulterError(err: Error, req: Request, res: Response, next: NextFunction) {
  if ((err as any).name === "MulterError") {
    // multer specific errors
    const mErr = err as any;
    if (mErr.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File size must be under 25MB" });
    }
    return res.status(400).json({ error: mErr.message || "Upload error" });
  }
  if (err.message && err.message.includes("Invalid file")) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
}

// --- External API forwarding (Node 18+ FormData/Blob) -----------
async function processImageWithExternalAPI(
  imageBuffer: Buffer,
  mimeType: string,
  endpoint: string
): Promise<Buffer> {
  const apiKey = process.env.CLEARSHOT_BG_API_KEY;

  if (!apiKey) {
    console.log("Demo mode: No CLEARSHOT_BG_API_KEY configured. Returning original image.");
    return imageBuffer;
  }

  try {
    // Use global FormData & Blob available in Node 18+
    // Append file as Blob so fetch handles multipart boundary automatically
    const form = new FormData();
    const fileExt = (mimeType.split("/")[1] || "png").replace(/[^a-z0-9]/gi, "");
    const fileName = `image.${fileExt}`;

    // Create Blob from buffer (Node 18+)
    // convert Buffer -> Uint8Array (ArrayBufferView) then create Blob
const uint8 = new Uint8Array(imageBuffer);
const fileBlob = new Blob([uint8], { type: mimeType });
form.append("image_file", fileBlob, fileName);


    // Prepare headers — do NOT set Content-Type; fetch will add boundary
    const headers: Record<string, string> = {};

    const lower = endpoint.toLowerCase();
    if (lower.includes("remove.bg") || lower.includes("removebg")) {
      // remove.bg expects X-Api-Key
      headers["X-Api-Key"] = apiKey;
    } else if (lower.includes("clipdrop") || lower.includes("clipdrop-api")) {
      // ClipDrop common header
      headers["x-api-key"] = apiKey;
      // Some ClipDrop endpoints also accept Authorization Bearer — but x-api-key should work
    } else {
      // default to Bearer token if provider uses that
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: form as unknown as BodyInit,
    });

    if (!response.ok) {
      const txt = await response.text().catch(() => "<non-text response>");
      console.error(`External API error (${endpoint}): ${response.status} ${response.statusText} — body: ${txt}`);
      // graceful fallback — return original buffer
      return imageBuffer;
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    console.error("External API error:", error);
    return imageBuffer;
  }
}

// Multer wrapper to show friendly errors
function uploadMiddleware(req: Request, res: Response, next: NextFunction) {
  upload.single("image")(req, res, (err) => {
    if (err) return handleMulterError(err, req, res, next);
    next();
  });
}

// --- Routes export ------------------------------------------------
export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Rate-limit all API routes
  app.use("/api", apiLimiter);

  // Remove background
  app.post("/api/remove-bg", uploadMiddleware, async (req: Request, res: Response) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No image file provided" });

      // Forward to remove.bg (placeholder endpoint)
      const output = await processImageWithExternalAPI(
        req.file.buffer,
        req.file.mimetype,
        "https://api.remove.bg/v1.0/removebg"
      );

      // return the processed binary (mime preserved)
      res.set("Content-Type", req.file.mimetype || "image/png");
      res.set("Content-Disposition", 'attachment; filename="processed.png"');
      res.send(output);
    } catch (err) {
      console.error("Remove background error:", err);
      res.status(500).json({ error: "Failed to process image" });
    }
  });

  // Remove object
  app.post("/api/remove-object", uploadMiddleware, async (req: Request, res: Response) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No image file provided" });

      const output = await processImageWithExternalAPI(
        req.file.buffer,
        req.file.mimetype,
        "https://clipdrop-api.co/remove-text/v1"
      );

      res.set("Content-Type", req.file.mimetype || "image/png");
      res.set("Content-Disposition", 'attachment; filename="processed.png"');
      res.send(output);
    } catch (err) {
      console.error("Remove object error:", err);
      res.status(500).json({ error: "Failed to process image" });
    }
  });

  // Enhance/upscale
  app.post("/api/enhance", uploadMiddleware, async (req: Request, res: Response) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No image file provided" });

      const output = await processImageWithExternalAPI(
        req.file.buffer,
        req.file.mimetype,
        "https://clipdrop-api.co/image-upscaling/v1/upscale"
      );

      res.set("Content-Type", req.file.mimetype || "image/png");
      res.set("Content-Disposition", 'attachment; filename="processed.png"');
      res.send(output);
    } catch (err) {
      console.error("Enhance photo error:", err);
      res.status(500).json({ error: "Failed to process image" });
    }
  });

  // Health & credits endpoints (example)
  app.get("/api/health", (req: Request, res: Response) => {
    res.json({
      status: "ok",
      demoMode: !process.env.CLEARSHOT_BG_API_KEY,
      message: process.env.CLEARSHOT_BG_API_KEY ? "API key configured" : "Running in demo mode"
    });
  });

  app.get("/api/credits/:visitorId", async (req: Request, res: Response) => {
    try {
      const { visitorId } = req.params;
      const credits = await storage.getCredits(visitorId);
      res.json({ credits, canDownloadHD: credits > 0 });
    } catch (err) {
      console.error("Get credits error:", err);
      res.status(500).json({ error: "Failed to get credits" });
    }
  });

  // Generic error handler
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
  });

  return httpServer;
}
