const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const ListItem = require("./models/ListItem");
const dotenv = require("dotenv");
const Agent = require("./models/Agent");

dotenv.config();
mongoose.connect(process.env.MONGO_URL);

const seedLoginData = async () => {
  try {
    await User.deleteMany();
    await ListItem.deleteMany();
    // await Agent.deleteMany();
    
    const user = await User.create({
      name: "Admin user",
      email: "admin@example.com",
      password: "123456",
      role: "Admin",
    });
    console.log("user seeded", user);
  } catch (error) {
    console.error("this is seed error", error);
  }
};

seedLoginData();
