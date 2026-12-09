// Get HTML elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];

// Function to add a task
function addTask() {

    const taskName = taskInput.value.trim();

    // Check whether input is empty
    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a task object
    const task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    // Add task to array
    tasks.push(task);

    // Clear input field
    taskInput.value = "";

    // Display tasks
    displayTasks();
}

// Function to display tasks
function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks yet. Add your first task!</p>';
    }

    tasks.forEach(function(task) {

        const taskCard = document.createElement("div");

        taskCard.className = task.completed
            ? "task-card completed"
            : "task-card";

        taskCard.innerHTML = `
            <span class="task-name">${escapeHTML(task.name)}</span>

            <div class="task-actions">
                <button class="complete-btn"
                    onclick="completeTask(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskCard);
    });

    updateDashboard();
}

// Function to complete a task
function completeTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    displayTasks();
}

// Function to delete a task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    displayTasks();
}

// Function to update dashboard counts
function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}

// Escape user input before inserting it into HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

// Allow Enter key to add a task
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});