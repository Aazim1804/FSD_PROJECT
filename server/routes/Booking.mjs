// server/routes/Booking.mjs

import express from "express";
import Booking from "../models/Booking.mjs";
import { auth } from "./auth.mjs";
import User from "../models/User.mjs";
import nodemailer from "nodemailer";

const router = express.Router();

/* ================= EMAIL TRANSPORTER ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "aazim.rahman555@gmail.com",
    pass: "frslbhaepadajgml"
  },
});

/* ================= CREATE BOOKING ================= */
router.post("/create", auth, async (req, res) => {
  try {
    const {
      location,
      fullName,
      phone,
      date,
      time,
      guests,
      occasion,
      specialRequests,
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const newBooking = new Booking({
      userId: req.user.id,
      email: user.email,
      location,
      fullName,
      phone,
      date,
      time,
      guests,
      occasion,
      specialRequests,
      status: "Pending",
    });

    await newBooking.save();

    /* ================= EMAIL: BOOKING RECEIVED ================= */

    await transporter.sendMail({
      from: `"RestoCabana" <aazim.rahman555@gmail.com>`,
      to: user.email,
      subject: "Your Table Reservation is Received ✨",
      html: `
      <div style="font-family:Arial;padding:25px">
        <h2 style="color:#d4af37">Reservation Received 🍽️</h2>

        <p>Your table reservation request has been successfully submitted!</p>

        <div style="margin-top:15px;padding:15px;border:1px solid #eee;border-radius:8px">

          <p><strong>Location:</strong> ${location}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Guests:</strong> ${guests}</p>

        </div>

        <p style="margin-top:20px">
          Our team will review and confirm your reservation shortly.
        </p>

        <p style="margin-top:20px">
          ✨ We look forward to hosting you at RestoCabana!
        </p>

        <p style="margin-top:30px">
          – The RestoCabana Team
        </p>
      </div>
      `,
    });

    res.status(201).json({ message: "Reservation successful" });

  } catch (error) {
    console.error("BOOKING ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});


/* ================= CUSTOMER: GET MY BOOKINGS ================= */
router.get("/my", auth, async (req, res) => {
  try {

    const bookings = await Booking.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/* ================= ADMIN / MANAGER: GET ALL BOOKINGS ================= */
router.get("/all", auth, async (req, res) => {
  try {

    if (req.user.role !== "admin" && req.user.role !== "manager") {
      return res.status(403).json({ message: "Access denied" });
    }

    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/* ================= UPDATE BOOKING STATUS ================= */
router.put("/:id/status", auth, async (req, res) => {
  try {

    if (req.user.role !== "admin" && req.user.role !== "manager") {
      return res.status(403).json({ message: "Access denied" });
    }

    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    booking.status = status;

    await booking.save();

    /* ================= EMAIL WHEN CONFIRMED ================= */

    if (status === "Confirmed") {

      await transporter.sendMail({
        from: `"RestoCabana" <aazim.rahman555@gmail.com>`,
        to: booking.email,
        subject: "Your Reservation is Officially Confirmed 🎉",
        html: `
        <div style="font-family:Arial;padding:25px">

          <h2 style="color:#d4af37">Your Evening Awaits ✨</h2>

          <p>Great news! Your reservation has been officially confirmed.</p>

          <div style="margin-top:15px;padding:15px;border:1px solid #eee;border-radius:8px">

            <p><strong>Location:</strong> ${booking.location}</p>
            <p><strong>Date:</strong> ${booking.date}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
            <p><strong>Guests:</strong> ${booking.guests}</p>

          </div>

          <p style="margin-top:20px">
            We can't wait to host you and create a memorable dining experience.
          </p>

          <p style="margin-top:30px">
            – The RestoCabana Team
          </p>

        </div>
        `,
      });
    }

    res.json(booking);

  } catch (error) {
    console.error("STATUS UPDATE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});


/* ================= MANAGER: GET BOOKINGS FOR BRANCH ================= */
router.get("/manager", auth, async (req, res) => {
  try {

    if (req.user.role !== "manager") {
      return res.status(403).json({ message: "Access denied" });
    }

    const manager = await User.findById(req.user.id);

    if (!manager) {
      return res.status(404).json({ message: "Manager not found" });
    }

    const bookings = await Booking.find({
      location: manager.branch
    }).sort({ createdAt: -1 });

    res.json(bookings);

  } catch (error) {
    console.error("MANAGER BOOKING ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;