const express = require("express");
const router = express.Router();
const controller = require("../controllers/entryController");
const { protect } = require("../middleware/auth");

router.get("/new", protect, controller.showForm);
router.post("/new", protect, controller.create);
router.get("/edit/:id", protect, controller.editForm);
router.post("/edit/:id", protect, controller.update);
router.post("/delete/:id", protect, controller.delete);

module.exports = router;
