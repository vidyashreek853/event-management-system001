const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static("public"));

// Optional: make pages/events.html the default homepage
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/pages/events.html");
});

// Routes
app.use("/api/events", require("./routes/eventRoutes"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));