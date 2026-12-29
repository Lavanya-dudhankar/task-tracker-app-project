
let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];

let currentFilter = "All";

// Add new task
document.getElementById("taskForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;
    const priority = document.getElementById("taskPriority").value;
    const date = document.getElementById("taskDate").value;

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        date: date,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    displayTasks();

    this.reset();
});

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "Pending") {
            return !task.completed;
        }

        if (currentFilter === "Completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task";

        if (task.completed) {
            div.classList.add("completed");
        }

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + task.priority;
        priority.className = "priority " + task.priority;

        const date = document.createElement("p");
        date.textContent = task.date ? "Due: " + task.date : "No due date";

        info.append(title, description, priority, date);

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.onclick = function() {
            toggleTask(task.id);
        };

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            deleteTask(task.id);
        };

        buttons.append(completeBtn, deleteBtn);

        div.append(info, buttons);

        taskList.appendChild(div);
    });

    updateDashboard();
}

// Mark task completed
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// Delete task
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

// Filter tasks
function filterTasks(filter) {

    currentFilter = filter;
    displayTasks();
}

// Update dashboard
function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("completedTasks").textContent = completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}

// Load tasks when app opens
displayTasks();
