const express = require("express");
const router = express.Router();

const { createItem, getItems, updateItem, deleteItem, getStats } = require("../controllers/itemController");
const { verifyToken } = require("../middleware/authMiddleware");

// ✅ PUT THIS FIRST
router.get("/stats", verifyToken, getStats);

// other routes
router.post("/", verifyToken, createItem);
router.get("/", verifyToken, getItems);
router.put("/:id", verifyToken, updateItem);
router.delete("/:id", verifyToken, deleteItem);

module.exports = router;