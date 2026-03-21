import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/auth.mjs";
import bookingRoutes from "./routes/Booking.mjs";
import orderRoutes from "./routes/Order.mjs";
import adminRoutes from "./routes/Admin.mjs";
import menuRoutes from "./routes/Menu.mjs";

dotenv.config();

const app = express();
const __dirname = path.resolve();

/* MIDDLEWARE */
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "https://your-render-url.onrender.com"
    ],
    credentials: true
  })
);

app.use(express.json());

/* DATABASE */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

/* API ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/menu", menuRoutes);

/* SERVE REACT BUILD */
app.use(express.static(path.join(__dirname, "build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

/* SERVER */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
