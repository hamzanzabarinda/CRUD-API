const express = require("express");
const router = express.Router();
const Item = require("../models/Item.js");

router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

router.get("/:id", async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

router.post("/", async (req, res) => {
  const item = new Item(req.body);
  const saved = await item.save();
  res.status(201).json(saved);
});

router.put("/:id", async (req, res) => {
  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

module.exports = router;