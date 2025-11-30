// server/index.ts
import express, { type Request, type Response, type NextFunction } from "express";
import { createServer, type Server } from "http";

/**
 * This index.ts is Windows-friendly:
 * - Uses numeric port listen (avoids object listen options)
 * - Dynamically imports ./routes to support both named and default exports
 * - Integrates Vite in dev if ./vite exists (non-fatal if missing)
 * - Provides basic middleware and graceful shutdown
 */

async function main() {
  const app = express();
  const httpServer = createServer(app);

  // Basic body parsing (keep limits reasonable)
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // Optional simple request logger (quiet by default)
  app.use((req: Request, _res: Response, next: NextFunction) => {
    if (process.env.NODE_ENV !== "production") {
      // console.debug(`[req] ${req.method} ${req.url}`);
    }
    next();
  });

  // Try to dynamically import and register routes (supports multiple export styles)
  try {
    const routesModule = (await import("./routes")) as any;
    // registerRoutes might be exported as named or default
    const registerRoutes =
      (routesModule && (routesModule.registerRoutes ?? routesModule.default)) || null;

    if (typeof registerRoutes === "function") {
      // registerRoutes signature in this project expects (httpServer, app)
      // call it and await in case it's async
      await registerRoutes(httpServer as Server, app);
    } else {
      console.warn("No registerRoutes export found in ./routes — skipping route registration.");
    }
  } catch (err) {
    console.error("Error loading ./routes module:", err);
  }

  // Serve static client in production if helper exists
  if (process.env.NODE_ENV === "production") {
    try {
      const staticModule = await import("./static");
      if (staticModule && typeof staticModule.serveStatic === "function") {
        staticModule.serveStatic(app);
      } else {
        console.warn("./static.serveStatic not found — ensure your production static serving is configured.");
      }
    } catch (err) {
      console.warn("No static module available or failed to load it:", err);
    }
  } else {
    // In dev, try to setup Vite middleware if available
    try {
      const viteModule = await import("./vite");
      if (viteModule && typeof viteModule.setupVite === "function") {
        await viteModule.setupVite(httpServer, app);
      }
    } catch (err) {
      // It's fine if vite integration isn't present
      if (process.env.NODE_ENV !== "production") {
        console.warn("Vite setup skipped or missing:", (err as any)?.message ?? err);
      }
    }
  }

  // Health endpoint
  app.get("/_health", (_req: Request, res: Response) => {
    res.status(200).json({
      status: "ok",
      env: process.env.NODE_ENV || "development",
    });
  });

  // Choose port safely (numeric). Default 5000
  const port = parseInt(String(process.env.PORT || "5000"), 10) || 5000;

  // Simple listen (no object options) to avoid Windows ENOTSUP
  httpServer.listen(port, () => {
    console.log(`serving on port ${port} (env=${process.env.NODE_ENV || "dev"})`);
  });

  // Server error handling
  httpServer.on("error", (err: any) => {
    if (err && err.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use. Set PORT env var to another port.`);
    } else if (err && err.code === "ENOTSUP") {
      console.error("Socket listen operation not supported on this system. Using plain port listen.", err);
    } else {
      console.error("HTTP server error:", err);
    }
  });

  // Graceful shutdown helper
  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down...`);
    httpServer.close((err) => {
      if (err) {
        console.error("Error during server close:", err);
        process.exit(1);
      }
      console.log("Server closed.");
      process.exit(0);
    });
    // fallback force exit after timeout
    setTimeout(() => {
      console.warn("Forcing exit after timeout.");
      process.exit(1);
    }, 10_000).unref();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));

  // Uncaught exception/rejection logging
  process.on("uncaughtException", (err) => {
    console.error("Uncaught exception:", err);
  });
  process.on("unhandledRejection", (reason) => {
    console.error("Unhandled rejection:", reason);
  });

  return httpServer;
}

main().catch((err) => {
  console.error("Fatal startup error:", err);
  process.exit(1);
});
