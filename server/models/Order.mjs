import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  fullName: String,
  phone: String,
  deliveryAddress: String,
  deliveryTime: String,
  orderItems: [
    {
      name: String,
      price: Number,
    },
  ],
  total: Number,
  status: {
    type: String,
    default: "Processing",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", orderSchema);