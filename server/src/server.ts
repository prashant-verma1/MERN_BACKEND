import "dotenv/config";
import express from "express";
import { connectDB } from "./db";
import cors from "cors";
import morgan from "morgan";
import { ok } from "./utils/envelope";
import { notFound } from "./middleware/notfound";
import { errorhandler } from "./middleware/errorHandler";
import { clerkMiddleware } from "@clerk/express";
import { authRouter } from "./routes/auth/auth.routes";

async function mainEntrySection() {
  await connectDB();

  const app = express();

  const corsOrigin = (process.env.CORS_ORIGIN || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    }),
  );

  app.use(express.json());
  app.use(morgan("dev"));
  app.use(clerkMiddleware());

  app.get("/health", (_req, res) => {
    res
      .status(200)
      .json(ok({ message: `Server is Healthy/ in running state` }));
  });
  app.use("/auth", authRouter);

  app.use(notFound);
  app.use(errorhandler);
  app.use(clerkMiddleware);

  const port = Number(process.env.PORT || 5000);

  app.listen(port, () => {
    console.log(`Server is listening to port ${port}`);
  });
}

mainEntrySection().catch((err) => {
  console.error("Failed to Start ", err);
  process.exit(1);
});
