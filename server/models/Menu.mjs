import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  available: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

export default mongoose.model("Menu", menuSchema);