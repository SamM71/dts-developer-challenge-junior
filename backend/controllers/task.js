const Task = require('../models/tasks');

async function createTask (req, res) {
  try {
    const task = await Task.create(req.body);
    res.status(201).json({ task });
  } catch (error) {
    res.status(500).json({ "error": error.message });
  }
}

module.exports = {
  createTask
};