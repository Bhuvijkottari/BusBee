const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const searchRoutes = require("./routes/search");
app.use("/api", searchRoutes);

app.get("/", (req, res) => {
  res.send("BusBee Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
