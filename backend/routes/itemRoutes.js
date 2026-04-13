const express = require("express");
const router = express.Router();

const { createItem, getItems, updateItem, deleteItem } = require("../controllers/itemController");
const { verifyToken } = require("../middleware/authMiddleware");

// protected routes
router.post("/", verifyToken, createItem);
router.get("/", verifyToken, getItems);
router.put("/:id", verifyToken, updateItem);
router.delete("/:id", verifyToken, deleteItem);

module.exports = router;