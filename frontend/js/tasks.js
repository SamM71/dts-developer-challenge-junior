document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');

    // Function to display task details
    function displayTaskDetails(task) {
        document.getElementById('displayTaskId').textContent = task.id || '-';
        document.getElementById('displayTaskName').textContent = task.name || '-';
        document.getElementById('displayTaskDesc').textContent = task.task_description || '(No description provided)';
        document.getElementById('displayTaskStatus').textContent = task.status || '-';
        document.getElementById('displayTaskDate').textContent = task.date_due || '-';
    }

    // Handle "Create Another Task" button
    document.getElementById('createAnotherBtn').addEventListener('click', function() {
        taskForm.reset();
        taskForm.style.display = 'block';
        document.getElementById('taskDisplay').classList.remove('show');
    });

    taskForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Get form values and normalize
        const nameInput = document.getElementById('taskName');
        const descInput = document.getElementById('taskDescription');
        const statusInput = document.getElementById('taskStatus');
        const dateInput = document.getElementById('taskDueDate');

        const taskName = nameInput.value.trim();
        const taskDescription = descInput.value.trim();
        const taskStatus = statusInput.value;
        const taskDueDate = dateInput.value; // YYYY-MM-DD

        // Client-side validation
        const errors = [];

        // Name: required, max 30 (DB limit)
        if (!taskName) {
            errors.push('Task name is required.');
        } else if (taskName.length > 30) {
            errors.push('Task name must be 30 characters or fewer.');
        }

        // Description: optional, max 500 (DB limit)
        if (taskDescription && taskDescription.length > 500) {
            errors.push('Description must be 500 characters or fewer.');
        }

        // Status: required and must be one of allowed values
        const allowedStatuses = ['not started', 'in progress', 'completed'];
        if (!taskStatus) {
            errors.push('Status is required.');
        } else if (!allowedStatuses.includes(taskStatus)) {
            errors.push('Invalid status selected.');
        }

        // Due date: required and must be a valid date (not in the past)
        if (!taskDueDate) {
            errors.push('Due date is required.');
        } else {
            const due = new Date(taskDueDate + 'T00:00:00');
            if (isNaN(due.getTime())) {
                errors.push('Due date is not a valid date.');
            } else {
                const today = new Date();
                today.setHours(0,0,0,0);
                if (due < today) {
                    errors.push('Due date cannot be in the past.');
                }
            }
        }

        if (errors.length) {
            alert('Please correct the following errors:\n- ' + errors.join('\n- '));
            return;
        }

        // Build payload, send null for empty description so DB stores NULL
        const taskData = {
            task_name: taskName,
            task_description: taskDescription === '' ? null : taskDescription,
            task_status: taskStatus,
            date_due: taskDueDate
        };

        // Disable submit button to prevent duplicate submissions
        const submitButton = taskForm.querySelector('button[type="submit"]');
        submitButton.disabled = true;

        try {
            // Send POST request to backend
            const response = await fetch('http://localhost:3000/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });

            if (!response.ok) {
                const text = await response.text().catch(() => null);
                throw new Error(`HTTP ${response.status} ${response.statusText} ${text ? '- ' + text : ''}`);
            }

            const result = await response.json();
            console.log('Task created successfully:', result);

            // Display task details
            displayTaskDetails(result.task);

            // Hide form and show task display
            taskForm.style.display = 'none';
            document.getElementById('taskDisplay').classList.add('show');
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Failed to create task. Please try again.');
        } finally {
            submitButton.disabled = false;
        }
    });
});
