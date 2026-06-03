// Function to calculate the remaining time for a task based on its type 
function calculateRemainingTime(taskType, totalTime, timeDone) {
    let timePerDay = taskType === 'Game' ? 2 : 5; // 2 hours per day for Game, 5 for School
    let totalDaysRequired = (totalTime - timeDone) / timePerDay;
    return totalDaysRequired > 0 ? totalDaysRequired : 0;
}

// Function to check if the task is overdue
function isOverdue(dueDate) {
    return new Date(dueDate) < new Date();
}

// Function to add a new task with priority, task type, and deadline
document.getElementById('add-task-button').addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();
    const dueDateInput = document.getElementById('due-date-input');
    const dueDate = dueDateInput.value;
    const priorityInput = document.getElementById('priority-input');
    const priority = priorityInput.value;
    const taskTypeInput = document.getElementById('task-type-input');
    const taskType = taskTypeInput.value;

    // Assuming the user inputs the total time required and time done so far
    const totalTimeInput = prompt("Enter the total time required for this task (in hours):");
    const timeDoneInput = prompt("Enter the time done so far (in hours):");

    const totalTime = parseInt(totalTimeInput, 10);
    const timeDone = parseInt(timeDoneInput, 10);

    if (taskText !== "" && !isNaN(totalTime) && !isNaN(timeDone)) {
        const taskList = document.getElementById('task-list');
        
        // Create new list item for task
        const li = document.createElement('li');
        const remainingTime = calculateRemainingTime(taskType, totalTime, timeDone);
        const overdueClass = isOverdue(dueDate) ? 'overdue' : ''; // Apply 'overdue' class if the task is overdue
        li.innerHTML = `
            <span>${taskText}</span>
            <span class="deadline">${dueDate ? `Due by: ${dueDate}` : ''}</span>
            <span class="priority">${priority ? `Priority: ${priority}` : ''}</span>
            <span class="task-type">${taskType ? `Type: ${taskType}` : ''}</span>
            <span class="remaining-time">Remaining Time: ${remainingTime} days</span>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
            <button class="subtask-toggle">Show/Hide Subtasks</button>
            <button class="mark-completed-btn">Mark Completed</button>  <!-- New button to mark as completed -->
            <ul class="subtask-list" style="display: none;"></ul>
        `;

        // Add overdue styling if the task is overdue
        if (overdueClass) {
            li.classList.add(overdueClass);
        }

        // Add event listener to mark task as completed
        const completedButton = li.querySelector('.mark-completed-btn');
        completedButton.addEventListener('click', function() {
            li.classList.add('completed');
            li.style.color = 'blue';
            li.style.backgroundColor = 'lightblue'; // Change background to light blue
            const buttons = li.querySelectorAll('button');
            buttons.forEach(button => {
                button.style.backgroundColor = 'blue';
                button.style.color = 'white';
            });
            const prioritySpan = li.querySelector('.priority');
            if (prioritySpan) {
                prioritySpan.textContent = 'Priority: Low'; // Set priority to Low
            }
        });

        // Add delete button functionality
        const deleteButton = li.querySelector('.delete-btn');
        deleteButton.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering the 'completed' toggle
            li.remove();
        });

        // Edit task functionality
        const editButton = li.querySelector('.edit-btn');
        editButton.addEventListener('click', function() {
            taskInput.value = taskText;
            dueDateInput.value = dueDate;
            priorityInput.value = priority;
            taskTypeInput.value = taskType;

            // Remove the task for editing
            li.remove();
        });

        // Toggle Subtasks visibility
        const subtaskToggleButton = li.querySelector('.subtask-toggle');
        const subtaskList = li.querySelector('.subtask-list');
        subtaskToggleButton.addEventListener('click', function() {
            subtaskList.style.display = subtaskList.style.display === 'none' ? 'block' : 'none';
        });

        // Add subtask functionality
        const addSubtaskButton = document.createElement('button');
        addSubtaskButton.textContent = 'Add Subtask';
        addSubtaskButton.addEventListener('click', function() {
            const subtaskText = prompt("Enter subtask description:");
            const subtaskDueDate = prompt("Enter subtask due date (YYYY-MM-DD):");
            const subtaskPriority = prompt("Enter subtask priority (High, Medium, Low):");
            const subtaskTime = parseInt(prompt("Enter the total time required for this subtask (in hours):"), 10);
            const subtaskTimeDone = parseInt(prompt("Enter the time done so far (in hours):"), 10);
            const subtaskRemainingTime = calculateRemainingTime('Subtask', subtaskTime, subtaskTimeDone);

            if (subtaskText && !isNaN(subtaskTime) && !isNaN(subtaskTimeDone)) {
                const subtaskItem = document.createElement('li');
                subtaskItem.innerHTML = `
                    <span>${subtaskText}</span>
                    <span class="subtask-deadline">${subtaskDueDate ? `Due by: ${subtaskDueDate}` : ''}</span>
                    <span class="subtask-priority">${subtaskPriority ? `Priority: ${subtaskPriority}` : ''}</span>
                    <span class="subtask-remaining-time">Remaining Time: ${subtaskRemainingTime} days</span>
                    <button class="subtask-delete-btn">Delete Subtask</button>
                `;
                const subtaskDeleteButton = subtaskItem.querySelector('.subtask-delete-btn');
                subtaskDeleteButton.addEventListener('click', function() {
                    subtaskItem.remove();
                });
                subtaskList.appendChild(subtaskItem);
            } else {
                alert("Please fill in all fields correctly.");
            }
        });

        // Append the add subtask button to the main task
        li.appendChild(addSubtaskButton);

        // Append new task to the list
        taskList.appendChild(li);

        // Clear the input fields after adding
        taskInput.value = '';
        dueDateInput.value = '';
        priorityInput.value = '';
        taskTypeInput.value = '';
    } else {
        alert("Please fill in all fields correctly.");
    }
});

// Function to sort tasks by Task Type
function sortByTaskType() {
    const tasks = document.querySelectorAll('#task-list li');
    const taskArray = Array.from(tasks);
    taskArray.sort((a, b) => {
        const typeA = a.querySelector('.task-type').textContent.toLowerCase();
        const typeB = b.querySelector('.task-type').textContent.toLowerCase();
        return typeA.localeCompare(typeB);
    });

    // Reorder tasks in the list
    const taskList = document.getElementById('task-list');
    taskArray.forEach(task => taskList.appendChild(task));
}

// Function to sort tasks by Priority
function sortByPriority() {
    const tasks = document.querySelectorAll('#task-list li');
    const taskArray = Array.from(tasks);
    taskArray.sort((a, b) => {
        const priorityA = a.querySelector('.priority').textContent.toLowerCase();
        const priorityB = b.querySelector('.priority').textContent.toLowerCase();
        return priorityA.localeCompare(priorityB);
    });

    // Reorder tasks in the list
    const taskList = document.getElementById('task-list');
    taskArray.forEach(task => taskList.appendChild(task));
}

// Function to sort tasks by Due Date
function sortByDueDate() {
    const tasks = document.querySelectorAll('#task-list li');
    const taskArray = Array.from(tasks);
    taskArray.sort((a, b) => {
        const dateA = new Date(a.querySelector('.deadline').textContent.replace('Due by: ', ''));
        const dateB = new Date(b.querySelector('.deadline').textContent.replace('Due by: ', ''));
        return dateA - dateB;
    });

    // Reorder tasks in the list
    const taskList = document.getElementById('task-list');
    taskArray.forEach(task => taskList.appendChild(task));
}
// Function to search tasks based on input
function searchTasks() {
    const searchBar = document.getElementById('search-bar');
    const filter = searchBar.value.toLowerCase();
    const tasks = document.querySelectorAll('#task-list li');

    tasks.forEach(task => {
        const taskText = task.querySelector('span').textContent.toLowerCase(); // Get the task name (assuming it's the first span)
        if (taskText.includes(filter)) {
            task.style.display = ''; // Show task if it matches search
        } else {
            task.style.display = 'none'; // Hide task if it doesn't match search
        }
    });
}

// Your existing code continues here...
// Function to calculate the remaining time for a task based on its type
function calculateRemainingTime(taskType, totalTime, timeDone) {
    let +Day = taskType === 'Game' ? 2 : 5; // 2 hours per day for Game, 5 for School
    let totalDaysRequired = (totalTime - timeDone) / timePerDay;
    return totalDaysRequired > 0 ? totalDaysRequired : 0;
}

// Function to check if the task is overdue
function isOverdue(dueDate) {
    return new Date(dueDate) < new Date();
}

// Function to add a new task with priority, task type, and deadline
document.getElementById('add-task-button').addEventListener('click', function() {
    // Task creation logic goes here...
});

// Event listeners for sorting buttons
document.getElementById('sort-task-type').addEventListener('click', sortByTaskType);
document.getElementById('sort-priority').addEventListener('click', sortByPriority);
document.getElementById('sort-due-date').addEventListener('click', sortByDueDate);






