const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    port: 3306
});

// ✅ Test DB connection & show tables
db.getConnection((err, connection) => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err.message);
    } else {
        console.log("✅ MySQL Connected Successfully");

        // 🔍 Query to show all tables in the connected database
        connection.query("SHOW TABLES", (err, results) => {
            if (err) {
                console.error("❌ Error fetching tables:", err.message);
            } else {
                console.log("📋 Tables in the database:");
                results.forEach((row) => {
                    // The key name changes based on your DB name, so get the first value dynamically
                    const tableName = Object.values(row)[0];
                    console.log("   -", tableName);
                });
            }
            connection.release();
        });
    }
});

module.exports = db;
