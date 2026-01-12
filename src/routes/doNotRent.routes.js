const express = require("express");
const DoNotRent = require("../models/DoNotRent");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const data = await DoNotRent.find().sort({ Name: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { Name, ID } = req.body;
    if (!Name) return res.status(400).json({ message: "Name is required" });

    const newItem = await DoNotRent.create({ Name, ID: ID || null });
    res.status(201).json(newItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save" });
  }
});

router.put("/:id", async (req, res) => {
  const { Name, ID } = req.body;
  const updated = await DoNotRent.findByIdAndUpdate(
    req.params.id,
    { Name, ID },
    { new: true }
  );
  res.json(updated);
});

// DELETE by Name
router.delete("/name/:name", async (req, res) => {
  const { name } = req.params;
  await DoNotRent.findOneAndDelete({ Name: name });
  res.json({ message: "Deleted" });
});


module.exports = router;
