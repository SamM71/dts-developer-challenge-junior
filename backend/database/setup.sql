DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
    task_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    task_name VARCHAR(30) NOT NULL,
    task_description VARCHAR(500),
    task_status VARCHAR(30) NOT NULL,
    date_due TIMESTAMP NOT NULL
);

INSERT INTO tasks (task_name, task_description, task_status, date_due) VALUES
    ('Code Review', 'Review pull requests for the backend API and provide feedback to the team.', 'Pending', '2025-12-06 10:30:00'),
    ('Database Backup', 'Perform a full backup of the PostgreSQL production database.', 'In Progress', '2025-12-06 14:00:00'),
    ('Client Meeting', 'Discuss project requirements and deliverables with the client.', 'Scheduled', '2025-12-07 16:00:00'),
    ('Unit Testing', 'Write and execute unit tests for the new authentication module.', 'Pending', '2025-12-07 11:15:00'),
    ('Deployment', 'Deploy the latest build to the staging environment and verify functionality.', 'Completed', '2025-12-05 09:00:00');