const express = require("express");
const router = express.Router();
const db = require("../db/conn");

router.post("/search-buses", (req, res) => {
    const { source, destination, time } = req.body;

    let query = "";
    let params = [];

    // CASE 1: No time entered → fetch all buses on that route
    if (!time || time.trim() === "") {
        query = `
            SELECT 
                b.bus_id,
                b.bus_name,
                b.bus_number,
                s1.stop_time AS source_time,
                s2.stop_time AS destination_time
            FROM stops_at s1
            JOIN stops_at s2 ON s1.bus_id = s2.bus_id
            JOIN stop st1 ON st1.stop_id = s1.stop_id
            JOIN stop st2 ON st2.stop_id = s2.stop_id
            JOIN bus b ON b.bus_id = s1.bus_id
            WHERE st1.stop_name = ?
              AND st2.stop_name = ?
              AND s1.stop_time < s2.stop_time
            ORDER BY s1.stop_time ASC;
        `;
        params = [source, destination];
    }

    // CASE 2: Time entered → 20-minute window
    else {
        query = `
            SELECT 
                b.bus_id,
                b.bus_name,
                b.bus_number,
                s1.stop_time AS source_time,
                s2.stop_time AS destination_time
            FROM stops_at s1
            JOIN stops_at s2 ON s1.bus_id = s2.bus_id
            JOIN stop st1 ON st1.stop_id = s1.stop_id
            JOIN stop st2 ON st2.stop_id = s2.stop_id
            JOIN bus b ON b.bus_id = s1.bus_id
            WHERE st1.stop_name = ?
              AND st2.stop_name = ?
              AND s1.stop_time < s2.stop_time
              AND s1.stop_time BETWEEN SUBTIME(?, '00:10:00') AND ADDTIME(?, '00:10:00')
            ORDER BY s1.stop_time ASC;
        `;
        params = [source, destination, time, time];
    }

    db.query(query, params, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

module.exports = router;
