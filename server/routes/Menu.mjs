import express from "express";
import Menu from "../models/Menu.mjs";
import { auth } from "./auth.mjs";

const router = express.Router();

/* ADD MENU ITEM */
router.post("/add", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const item = await Menu.create(req.body);

    res.json(item);

  } catch (err) {
    console.error("MENU ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

/* GET ALL MENU ITEMS */
router.get("/all", async (req, res) => {
  try {
    const items = await Menu.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;