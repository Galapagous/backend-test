import express, { Express } from "express";
import dotenv from "dotenv";
import { Database } from "./infrastructure/config/database";
import { setupContainer } from "./infrastructure/container/setup";
import { createUserRoutes } from "./presentation/routes/userRoutes";
import { errorHandler } from "./presentation/middleware/errorHandler";
import { UserController } from "./presentation/controller/UserController";
import { logger } from "./shared/utils";
import { PostController } from "./presentation/controller/PostController";
import { createPostRoutes } from "./presentation/routes/postRoute";

dotenv.config();

// Validate required environment variables
const requiredEnvVars = ["MONGODB_URI", "DB_NAME"];
const missingEnvVars = requiredEnvVars.filter((envVar) => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  logger.error(
    `Missing required environment variables: ${missingEnvVars.join(", ")}`,
  );
  process.exit(1);
}

class App {
  private app: Express;
  private database: Database;

  constructor() {
    this.app = express();
    this.database = Database.getInstance();
  }

  private setupMiddleware(): void {
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    const container = setupContainer();

    // Health check
    this.app.get("/health", (req, res) => {
      res.json({ status: "ok", timestamp: new Date(), type: req.baseUrl });
    });

    // API routes
    const userController = container.resolve<UserController>("UserController");
    const postController = container.resolve<PostController>("PostController");
    this.app.use("/api/auth", createUserRoutes(userController));
    this.app.use("/api/posts", createPostRoutes(postController));
  }

  private setupErrorHandling(): void {
    this.app.use(errorHandler);
  }

  async start(): Promise<void> {
    try {
      // Connect to database
      const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017";
      const dbName = process.env.DB_NAME || "clean_api";
      await this.database.connect(mongoUri, dbName);

      // Setup middleware and routes
      this.setupMiddleware();
      this.setupRoutes();
      this.setupErrorHandling();

      // Start server
      const port = process.env.PORT || 3000;
      this.app.listen(port, () => {
        logger.info(`Server is running on port ${port}`);
      });
    } catch (error) {
      logger.error("Failed to start application:", error);
      process.exit(1);
    }
  }

  async stop(): Promise<void> {
    await this.database.disconnect();
  }
}

// Handle graceful shutdown
const app = new App();

process.on("SIGINT", async () => {
  logger.info("\nShutting down gracefully...");
  await app.stop();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  logger.info("\nShutting down gracefully...");
  await app.stop();
  process.exit(0);
});

// Start application
app.start();
