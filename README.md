# Interactive To-Do List

An interactive task management application built with HTML, CSS, and JavaScript. This project helps users organize tasks, track progress, manage subtasks, prioritize work, and estimate completion times.

## Features

### Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed

### Task Details
Each task can include:
- Task name
- Due date
- Priority level (High, Medium, Low)
- Task type
- Estimated total work hours
- Hours completed so far

### Time Estimation
The application estimates the number of days required to complete a task based on its type:

- Game tasks: 2 hours of work per day
- School tasks: 5 hours of work per day

Remaining time is automatically calculated and displayed.

### Subtasks
Each task supports:
- Creating subtasks
- Setting subtask deadlines
- Assigning subtask priorities
- Tracking estimated completion time
- Deleting subtasks

### Task Status Tracking
- Overdue tasks are automatically highlighted
- Completed tasks are visually marked
- Completed tasks are automatically set to Low Priority

### Search Functionality
Search for tasks by name using the search bar.

### Sorting Options
Tasks can be sorted by:
- Task Type
- Priority
- Due Date

## How to Use

### Creating a Task

1. Enter a task name.
2. Select a due date.
3. Choose a priority level.
4. Select a task type.
5. Click **Add Task**.
6. Enter:
   - Total hours required
   - Hours completed so far

The application will calculate the estimated remaining completion time.

### Editing a Task

1. Click the **Edit** button.
2. Modify the task information.
3. Re-add the task with the updated information.

### Completing a Task

1. Click **Mark Completed**.
2. The task will be highlighted and its priority will automatically become Low.

### Managing Subtasks

1. Click **Add Subtask**.
2. Enter:
   - Subtask description
   - Due date
   - Priority
   - Total work hours
   - Hours completed
3. Use **Show/Hide Subtasks** to manage visibility.

### Searching Tasks

Use the search bar to filter tasks by name.

### Sorting Tasks

Use the sorting buttons to organize tasks by:
- Task Type
- Priority
- Due Date

## Technologies Used

- HTML
- CSS
- JavaScript

## Future Improvements

Potential future enhancements include:

- Local storage support
- Persistent data saving
- User accounts
- Calendar integration
- Drag-and-drop task management
- Improved priority ranking system
- Progress bars for tasks and subtasks

## Author

Andrew Darfoor
