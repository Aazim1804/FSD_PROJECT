import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.mjs";
import mongoose from "mongoose";
import nodemailer from "nodemailer";

const router = express.Router();

/* ================= EMAIL TRANSPORTER ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "aazim.rahman555@gmail.com",
    pass: "frslbhaepadajgml",  
  },
});

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      email,
      password: hashedPassword,
      role: "customer",
    });

    /* 📧 SEND WELCOME EMAIL */
    await transporter.sendMail({
      from: '"RestoCabana" <aazim.rahman555@gmail.com>',
      to: email,
      subject: "Welcome to RestoCabana 🍽️",
      html: `
        <div style="font-family: Arial, sans-serif; padding:20px;">
          <h2 style="color:#d4af37;">Welcome to RestoCabana</h2>
          <p>Your account has been successfully created!</p>
          <p><strong>Registered Email:</strong> ${email}</p>
          <br/>
          <p>We look forward to serving you.</p>
          <p style="margin-top:20px;">– The RestoCabana Team</p>
        </div>
      `,
    });

    res.status(201).json({ message: "Registration successful" });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        email: user.email,
      },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= AUTH MIDDLEWARE ================= */
export const auth = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
    });
  }

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");

    if (!mongoose.Types.ObjectId.isValid(decoded.id)) {
      return res.status(400).json({
        message: "Invalid user id in token.",
      });
    }

    req.user = decoded;
    next();

  } catch (err) {
    res.status(401).json({ message: "Invalid token." });
  }
};

export default router;