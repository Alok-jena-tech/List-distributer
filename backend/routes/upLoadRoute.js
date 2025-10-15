const express = require("express");
const fs = require("fs");
const {parse } = require("csv-parse");
const xlsx = require("xlsx");
const upload = require("../middleware/upload");
const Agent = require("../models/Agent");
const ListItem = require("../models/ListItem");
const distributeTasks = require("../utils/distribute");
const router = express.Router();
const auth = require("../middleware/auth");

// Parse CSV file
async function parseCSV(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(parse ({ columns: true, trim: true }))
      .on("data", (data) => results.push(data))
      .on("end", () => resolve(results))
      .on("error", reject);
  });
}

// Parse Excel file
async function parseExcel(filePath) {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(sheet);
}

router.post("/uploads", upload.single("file"), auth, async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    let tasks = [];
    const ext = req.file.originalname.split(".").pop();

    if (ext === "csv") {
      tasks = await parseCSV(req.file.path);
    } else {
      tasks = await parseExcel(req.file.path);
    }
    // Validate format
    if (!tasks.every((t) => t.FirstName && t.Phone && t.Notes)) {
      return res.status(400).json({ message: "Invalid CSV format" });
    }

    function normalizeKeys(obj) {
      const newObj = {};
      for (let key in obj) {
        newObj[key.toLowerCase()] = obj[key]; // force lowercase
      }
      return newObj;
    }

    
    tasks = tasks.map(normalizeKeys).map((t) => ({
      firstName: t.firstname,
      phone: t.phone,
      notes: t.notes,
    }));


    // Get all agents
    const agents = await Agent.find();
    if (agents.length === 0) {
      return res.status(400).json({ message: "No agents found" });
    }

    // Distribute tasks
    const distributed = await distributeTasks(tasks, agents, req.user._id);
    console.log("distributed goint", distributed);
    // Save to DB
    await ListItem.insertMany(distributed);

    res.status(200).json({ message: "File uploaded and tasks distributed",status:200});
  } catch (error) {
    res.status(500).json({ message: "server error123" });
  }
});
module.exports = router;
