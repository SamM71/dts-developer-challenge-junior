document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');

    taskForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Get form values
        const taskName = document.getElementById('taskName').value;
        const taskDescription = document.getElementById('taskDescription').value;
        const taskStatus = document.getElementById('taskStatus').value;
        const taskDueDate = document.getElementById('taskDueDate').value;

        // Create task object
        const taskData = {
            task_name: taskName,
            task_description: taskDescription,
            task_status: taskStatus,
            date_due: taskDueDate
        };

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
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log('Task created successfully:', result);

            // Reset form
            taskForm.reset();

            // Show success message
            alert('Task created successfully!');
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Failed to create task. Please try again.');
        }
    });
});
