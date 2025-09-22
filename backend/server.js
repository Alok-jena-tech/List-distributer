const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db.js");
const uploadRoute = require("./routes/upLoadRoute.js");
const authRouter = require("./routes/auth.js");
const agentRouter = require("./routes/Agent.js");

dotenv.config();

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);
connectDB();

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api", uploadRoute);
app.use("/api", authRouter);
app.use("/api", agentRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
