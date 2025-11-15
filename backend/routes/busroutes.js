const express = require("express");
const router = express.Router();
const { getAllBuses } = require("../controllers/buscontroller");

router.get("/", getAllBuses);

module.exports = router;
