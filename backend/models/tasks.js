class Task {

  constructor ({ task_id, task_name, task_description, status, date_due }) {
    this.id = task_id;
    this.name = task_name;
    this.task_description = task_description.task_description;
    this.status = status;
    this.date_due = date_due;
  }

}

module.exports = Task;