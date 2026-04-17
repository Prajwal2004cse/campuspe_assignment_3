const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {

    const { name, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

        db.query(sql, [name, email, hashedPassword], (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({ message: "User registered successfully ✅" });
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// LOGIN
exports.login = (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(400).json({ message: "User not found ❌" });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password ❌" });
        }

        const token = jwt.sign(
            { id: user.id },
            "secretkey",
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful ✅",
            token
        });

    });
};

const crypto = require("crypto");

exports.forgotPassword = (req, res) => {

  const { email } = req.body;

  const token = crypto.randomBytes(32).toString("hex");

  const expiry = new Date(Date.now() + 3600000); // 1 hour

  const sql = `
    UPDATE users 
    SET reset_token = ?, reset_token_expiry = ?
    WHERE email = ?
  `;

  db.query(sql, [token, expiry, email], (err, result) => {

    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found ❌" });
    }

    res.json({
      message: "Reset token generated ✅",
      token // ⚠️ normally sent via email
    });
  });
};


exports.resetPassword = async (req, res) => {

  const { token, newPassword } = req.body;

  const sql = `
    SELECT * FROM users 
    WHERE reset_token = ? AND reset_token_expiry > NOW()
  `;

  db.query(sql, [token], async (err, result) => {

    if (err) return res.status(500).json({ error: err.message });

    if (result.length === 0) {
      return res.status(400).json({ message: "Invalid or expired token ❌" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const updateSql = `
      UPDATE users 
      SET password = ?, reset_token = NULL, reset_token_expiry = NULL
      WHERE reset_token = ?
    `;

    db.query(updateSql, [hashedPassword, token], (err2) => {

      if (err2) return res.status(500).json({ error: err2.message });

      res.json({ message: "Password reset successful ✅" });
    });
  });
};