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