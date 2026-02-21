const express = require("express");
const router = express.Router();
const { createEvent, getEvents } = require("../controllers/eventController");

router.get("/", getEvents);     // Fetch all events
router.post("/", createEvent);   // Add new event

module.exports = router;