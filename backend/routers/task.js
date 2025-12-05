const { Router } = require('express');

const taskController = require('../controllers/task');

const taskRouter = Router();

taskRouter.post('/', taskController.createTask);

module.exports = taskRouter;