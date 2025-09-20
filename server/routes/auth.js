const express = require("express");
const router = express.Router();
const User = require("../models/User");
const TestRecord = require("../models/TestRecord");


router.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).send("User exists");
  const user = new User({ email, password });
  await user.save();
  res.sendStatus(200);
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (user) res.sendStatus(200);
  else res.sendStatus(401);
});

router.post("/submit", async (req, res) => {
  try {
    const { email, answers, tabSwitches, score } = req.body;
    const record = new TestRecord({ email, answers, tabSwitches, score });
    await record.save();
    res.sendStatus(200);
  } catch (err) {
    console.error("Error saving test result:", err);
    res.status(500).send("Server error");
  }
});


module.exports = router;
