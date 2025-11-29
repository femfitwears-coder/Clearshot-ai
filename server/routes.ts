import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { uploadValidation } from "@shared/schema";
import * as path from "path";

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
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File size must be under 25MB" });
    }
    return res.status(400).json({ error: err.message });
  }
  if (err.message.includes("Invalid file")) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
}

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
    const FormData = (await import("form-data")).default;
    const formData = new FormData();
    formData.append("image_file", imageBuffer, {
      filename: `image.${mimeType.split("/")[1]}`,
      contentType: mimeType,
    });

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        ...formData.getHeaders(),
      },
      body: formData as any,
    });

    if (!response.ok) {
      console.error(`External API error: ${response.status} ${response.statusText}`);
      throw new Error(`External API error: ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    console.error("External API error:", error);
    return imageBuffer;
  }
}

function uploadMiddleware(req: Request, res: Response, next: NextFunction) {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    next();
  });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.use("/api", apiLimiter);

  app.post(
    "/api/remove-bg",
    uploadMiddleware,
    async (req: Request, res: Response) => {
      try {
        if (!req.file) {
          return res.status(400).json({ error: "No image file provided" });
        }

        const processedBuffer = await processImageWithExternalAPI(
          req.file.buffer,
          req.file.mimetype,
          "https://api.remove.bg/v1.0/removebg"
        );

        res.set("Content-Type", req.file.mimetype);
        res.set("Content-Disposition", 'attachment; filename="processed.png"');
        res.send(processedBuffer);
      } catch (error) {
        console.error("Remove background error:", error);
        res.status(500).json({ error: "Failed to process image" });
      }
    }
  );

  app.post(
    "/api/remove-object",
    uploadMiddleware,
    async (req: Request, res: Response) => {
      try {
        if (!req.file) {
          return res.status(400).json({ error: "No image file provided" });
        }

        const processedBuffer = await processImageWithExternalAPI(
          req.file.buffer,
          req.file.mimetype,
          "https://clipdrop-api.co/remove-text/v1"
        );

        res.set("Content-Type", req.file.mimetype);
        res.set("Content-Disposition", 'attachment; filename="processed.png"');
        res.send(processedBuffer);
      } catch (error) {
        console.error("Remove object error:", error);
        res.status(500).json({ error: "Failed to process image" });
      }
    }
  );

  app.post(
    "/api/enhance",
    uploadMiddleware,
    async (req: Request, res: Response) => {
      try {
        if (!req.file) {
          return res.status(400).json({ error: "No image file provided" });
        }

        const processedBuffer = await processImageWithExternalAPI(
          req.file.buffer,
          req.file.mimetype,
          "https://clipdrop-api.co/image-upscaling/v1/upscale"
        );

        res.set("Content-Type", req.file.mimetype);
        res.set("Content-Disposition", 'attachment; filename="processed.png"');
        res.send(processedBuffer);
      } catch (error) {
        console.error("Enhance photo error:", error);
        res.status(500).json({ error: "Failed to process image" });
      }
    }
  );

  app.get("/api/credits/:visitorId", async (req: Request, res: Response) => {
    try {
      const { visitorId } = req.params;
      const credits = await storage.getCredits(visitorId);
      res.json({ credits, canDownloadHD: credits > 0 });
    } catch (error) {
      console.error("Get credits error:", error);
      res.status(500).json({ error: "Failed to get credits" });
    }
  });

  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ 
      status: "ok", 
      demoMode: !process.env.CLEARSHOT_BG_API_KEY,
      message: process.env.CLEARSHOT_BG_API_KEY 
        ? "API key configured" 
        : "Running in demo mode - set CLEARSHOT_BG_API_KEY for real processing"
    });
  });

  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
  });

  return httpServer;
}
