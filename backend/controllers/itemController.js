const db = require("../db");

// CREATE
exports.createItem = async (req, res) => {

  const { title, description, status } = req.body;

  const sql = `
    INSERT INTO items (user_id, title, description, status)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [req.userId, title, description, status || "active"], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Item created successfully ✅" });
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
exports.updateItem = async (req, res) => {

  const { id } = req.params;
  const { title, description, status } = req.body;

  const sql = `
    UPDATE items 
    SET title = ?, description = ?, status = ?
    WHERE id = ? AND user_id = ?
  `;

  db.query(sql, [title, description, status, id, req.userId], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({ message: "Item updated successfully ✅" });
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

exports.getStats = (req, res) => {

  const sql = `
    SELECT 
      COUNT(*) AS total,
      SUM(status = 'active') AS active,
      SUM(status = 'pending') AS pending,
      SUM(status = 'completed') AS completed
    FROM items
    WHERE user_id = ?
  `;

  db.query(sql, [req.userId], (err, result) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result[0]);
  });
};