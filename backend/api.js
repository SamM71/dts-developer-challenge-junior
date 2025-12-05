const express = require('express');
const cors = require('cors');

const taskRouter = require('./routers/task');

const api = express();

api.use(cors());
api.use(express.json());

api.get("/", (req, res) => {
    res.json({
        title: "Tasks",
        description: "Add tasks to database"
    })
})

api.use("/tasks", taskRouter);

module.exports = api;