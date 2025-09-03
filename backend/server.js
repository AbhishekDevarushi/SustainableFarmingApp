// server.js
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());

// Fake user DB
let users = [
  { username: "farmer1", password: bcrypt.hashSync("password123", 10) },
  { username: "farmer2", password: bcrypt.hashSync("secret456", 10) }
];

// Garden stock
let stock = {
  tomatoes: 10,
  carrots: 5,
  potatoes: 8
};

// ✅ Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (user && bcrypt.compareSync(password, user.password)) {
    res.json({ success: true, message: "Login successful!" });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

// ✅ Request produce
app.post("/request", (req, res) => {
  const { item, quantity } = req.body;
  if (!stock[item]) return res.json({ success: false, message: "Item not found" });

  if (stock[item] >= quantity) {
    stock[item] -= quantity;
    res.json({ success: true, message: `You got ${quantity} ${item}. Remaining: ${stock[item]}` });
  } else {
    res.json({ success: false, message: `${item} is out of stock!` });
  }
});

// ✅ Get stock
app.get("/stock", (req, res) => {
  res.json(stock);
});

// Start server
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
