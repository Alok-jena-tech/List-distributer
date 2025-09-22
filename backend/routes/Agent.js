const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Agent = require("../models/Agent");
const bcrypt = require("bcryptjs");
const ListItem = require("../models/ListItem");

router.post("/agent", auth, async (req, res) => {
  const { name, email, mobile, password } = req.body;
  if (!name || !email || !mobile || !password)
    return res.status(400).json({ message: "All fields required" });
  try {
    const existing = await Agent.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Agent already exists" });
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    const agent = new Agent({ name, email, mobile, password: hashed });
    await agent.save();
    res
      .status(200)
      .json({ status: 200, agent, message: "Agent created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

router.get("/agent", auth, async (req, res) => {
  try {
    const agents = await Agent.find().select("-password");
    res.status(200).json(agents);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

router.get("/agent/task/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const resp = await ListItem.find({ assignedTo: id });
    res.status(200).json(resp);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
