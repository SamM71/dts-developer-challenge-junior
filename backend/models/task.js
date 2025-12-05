class Task {

  constructor ({ task_id, task_name, task_description, task_status, date_due }) {
    this.id = task_id;
    this.name = task_name;
    this.task_description = task_description.task_description;
    this.status = task_status;
    this.date_due = date_due;
  }

  static async create(data) {
    const {task_name, task_description, task_status, date_due} = data;
    const response = await Client.query(
      `INSERT INTO tasks (task_name, task_description, task_status, date_due)
       VALUES ($1, $2, $3, $4)
       RETURNING *;`,
      [task_name, task_description, task_status, date_due]
    );
    return new Task(response.rows[0]);
  }

}

module.exports = Task;