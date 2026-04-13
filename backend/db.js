const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prajwal@123",
    database: "campuspe_assignment_3"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
    } else {
        console.log("MySQL Connected ✅");
    }
});

module.exports = db;