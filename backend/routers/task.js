const { Router } = require('express');

const taskController = require('../controllers/task');

const taskRouter = Router();

taskRouter.post('/tasks', taskController.createTask);

module.exports = taskRouter;