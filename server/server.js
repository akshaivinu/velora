import { config } from "dotenv";
import express from "express";
import { connectDB } from "./config/db.config.js";

import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";

import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

const app = express();

config();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`server running on http://localhost:${process.env.PORT}`);
  });
});
