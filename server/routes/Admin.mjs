// server/routes/Admin.mjs

import express from "express";
import { auth } from "./auth.mjs";
import Order from "../models/Order.mjs";
import Booking from "../models/Booking.mjs";
import User from "../models/User.mjs";
import mongoose from "mongoose";

const router = express.Router();

/* ================= REVENUE DASHBOARD ================= */
router.get("/revenue", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const orders = await Order.find({ status: "Delivered" });

    let total = 0;
    let todayTotal = 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    orders.forEach(order => {
      total += order.total;

      if (new Date(order.createdAt) >= today) {
        todayTotal += order.total;
      }
    });

    res.json({
      total,
      today: todayTotal,
      orders: await Order.countDocuments()
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* ================= ALL ORDERS ================= */
router.get("/orders", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= UPDATE ORDER STATUS ================= */
router.put("/orders/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= ALL BOOKINGS ================= */
router.get("/bookings", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= USERS ================= */
router.get("/users", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const users = await User.find();
    res.json(users);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= PROMOTE USER ================= */
router.put("/users/:id/promote", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      {
        role: "manager",
        branch: req.body.branch
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ================= ANALYTICS ================= */
router.get("/analytics", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    // Most ordered dish
    const topDish = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.name",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 1 }
    ]);

    // Branch performance
    const branchStats = await Booking.aggregate([
      {
        $group: {
          _id: "$location",
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      topDish: topDish[0] || null,
      branchStats
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;