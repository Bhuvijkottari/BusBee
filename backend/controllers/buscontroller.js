const db = require("../db/conn");

// Get all buses
const getAllBuses = (req, res) => {
  const query = "SELECT * FROM route";
  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching buses:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
};

module.exports = { getAllBuses };
