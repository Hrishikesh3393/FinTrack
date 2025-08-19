const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const entryController = require("../controllers/entryController");
const { protect } = require("../middleware/auth");

// Auth routes
router.get("/register", (req, res) => res.render("register"));
router.post("/register", authController.register);

router.get("/login", (req, res) => res.render("login"));
router.post("/login", authController.login);

router.get("/logout", authController.logout);

router.get("/dashboard", protect, entryController.dashboard);

module.exports = router;
