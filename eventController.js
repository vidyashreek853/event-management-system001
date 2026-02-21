const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body); // Save to MongoDB
    res.json(event); // Send back to frontend
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Event creation failed" });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events" });
  }
};