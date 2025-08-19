const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const cookieParser = require("cookie-parser");

dotenv.config();
const app = express();

// Connect to DB
require("./config/db")();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Routes
app.use("/", require("./routes/authRoutes"));
app.use("/entries", require("./routes/entryRoutes"));

// Start Server
const PORT = process.env.PORT || 5000;
app.get("/", (req, res) => {
  res.render("login");
});
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
