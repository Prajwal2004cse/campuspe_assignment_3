const db = require("../db");

// CREATE
exports.createItem = (req, res) => {

    const { title, description } = req.body;
    const userId = req.userId;

    const sql = "INSERT INTO items (user_id, title, description) VALUES (?, ?, ?)";

    db.query(sql, [userId, title, description], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Item created ✅" });
    });
};


// READ
exports.getItems = (req, res) => {

    const userId = req.userId;

    const sql = "SELECT * FROM items WHERE user_id = ?";

    db.query(sql, [userId], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);
    });
};


// UPDATE
exports.updateItem = (req, res) => {

    const { id } = req.params;
    const { title, description } = req.body;

    const sql = "UPDATE items SET title=?, description=? WHERE id=?";

    db.query(sql, [title, description, id], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Item updated ✅" });
    });
};


// DELETE
exports.deleteItem = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM items WHERE id=?";

    db.query(sql, [id], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Item deleted ✅" });
    });
};