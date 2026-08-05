import dotenv from "dotenv";
import express from "express";
import { connctDB } from "./src/lib/db.js";
import authRoutes from "./src/routes/auth.route.js";

dotenv.config();
const app = express();
app.use(express.json());

const port = process.env.PORT || 5001;
app.use(express.json());
app.use("/api/auth", authRoutes);

app.listen(port, () => {
  console.log(`Port is listening to ${port}`);
  connctDB();
});
