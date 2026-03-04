import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.mjs";
import bookingRoutes from "./routes/Booking.mjs";
import orderRoutes from "./routes/Order.mjs";
import Booking from "./models/Booking.mjs";
import dotenv from "dotenv";


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose 
  .connect("mongodb://127.0.0.1:27017/restocabana")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/auth", authRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/order", orderRoutes);


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
