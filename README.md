# task-tracker-app-project

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Task Tracker App</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <header>
        <h1>Task Tracker</h1>
        <p>Organize your tasks and achieve your goals!</p>
    </header>

    <section class="dashboard">
        <div class="card">
            <h3>Total Tasks</h3>
            <p id="totalTasks">0</p>
        </div>

        <div class="card">
            <h3>Pending</h3>
            <p id="pendingTasks">0</p>
        </div>

        <div class="card">
            <h3>Completed</h3>
            <p id="completedTasks">0</p>
        </div>
    </section>

    <section class="task-form">
        <h2>Add New Task</h2>

        <form id="taskForm">
            <input type="text" id="taskTitle"
                placeholder="Enter task title" required>

            <textarea id="taskDescription"
                placeholder="Task description"></textarea>

            <select id="taskPriority">
                <option value="High">High Priority</option>
                <option value="Medium" selected>Medium Priority</option>
                <option value="Low">Low Priority</option>
            </select>

            <input type="date" id="taskDate">

            <button type="submit">Add Task</button>
        </form>
    </section>

    <section class="task-section">
        <h2>My Tasks</h2>

        <div class="filters">
            <button onclick="filterTasks('All')">All</button>
            <button onclick="filterTasks('Pending')">Pending</button>
            <button onclick="filterTasks('Completed')">Completed</button>
        </div>

        <div id="taskList"></div>
    </section>

    <section class="progress-section">
        <h2>Task Progress</h2>
        <div class="progress-bar">
            <div id="progress"></div>
        </div>
        <p id="progressText">0% Completed</p>
    </section>

</div>

<script src="script.js"></script>
</body>
</html>
