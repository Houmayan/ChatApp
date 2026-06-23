import express from "express";
import authRoutes from "./src/routes/auth.route.js";
const app = express();
app.use("/api/auth", authRoutes);

app.listen(3000, () => {
  console.log(`Port is listening to ${3000}`);
});
