import express from "express";
import Item from "../models/Item.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const item = new Item(req.body);
  const saved = await item.save();
  res.json(saved);
});

router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;