import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    default: "customer" // admin / customer
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  branch:{
  type: String,
  default: null
}
});

export default mongoose.model("User", userSchema);
