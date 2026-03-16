import { config } from "dotenv";
import express from "express";
import { connectDB } from "./config/db.config.js";

const app = express();

config();

const products = [
  {
    name: "one",
  },
  {
    name: "two",
  },
];

app.get("/products", (req, res) => {
  res.json(products);
});

connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`server running on http://localhost:${process.env.PORT}`);
  });
});
