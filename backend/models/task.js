const client = require('../database/connect');

class Task {

  constructor (data) {
    this.id = data.task_id;
    this.name = data.task_name;
    this.task_description = data.task_description;
    this.status = data.task_status;
    this.date_due = data.date_due;
  }

  static async create(data) {
    try {
      const {task_name, task_description, task_status, date_due} = data;
      const response = await client.query(
        `INSERT INTO tasks (task_name, task_description, task_status, date_due)
        VALUES ($1, $2, $3, $4)
        RETURNING *;`,
        [task_name, task_description, task_status, date_due]
      );
      return new Task(response.rows[0]);
    } catch (error) {
      throw new Error("Unable to create task.");
    }
  }
}

module.exports = Task;