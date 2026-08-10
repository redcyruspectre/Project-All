// ==========================================
// Daily Tasks
// ==========================================

// Get Tasks
function getTasks(day) {
    return JSON.parse(localStorage.getItem(day + "-tasks")) || [];
}

// Save Tasks
function saveTasks(day, tasks) {
    localStorage.setItem(day + "-tasks", JSON.stringify(tasks));
}

// Add Task
function addTask(day) {

    const input = document.getElementById(day + "-task-input");

    if (!input) return;

    const value = input.value.trim();

    if (value === "") {
        if (typeof showToast === "function") {
            showToast("Task Error", "Please enter a task.");
        }
        return;
    }

    const priority = prompt(
        "Priority? (High / Medium / Low)",
        "Medium"
    ) || "Medium";

    const tasks = getTasks(day);

    tasks.push({
        text: value,
        completed: false,
        priority: priority
    });

    saveTasks(day, tasks);

    input.value = "";

    renderTasks(day);
}

// Toggle Task
function toggleTask(day, index) {

    const tasks = getTasks(day);

    if (!tasks[index]) return;

    tasks[index].completed = !tasks[index].completed;

    saveTasks(day, tasks);

    renderTasks(day);
}

// Delete Task
function deleteTask(day, index) {

    const tasks = getTasks(day);

    tasks.splice(index, 1);

    saveTasks(day, tasks);

    renderTasks(day);
}

// Edit Task
function editTask(day, index) {

    const tasks = getTasks(day);

    if (!tasks[index]) return;

    const value = prompt(
        "Edit Task",
        tasks[index].text
    );

    if (value === null) return;

    if (value.trim() === "") {
        if (typeof showToast === "function") {
            showToast("Task Error", "Task cannot be empty.");
        }
        return;
    }

    tasks[index].text = value.trim();

    saveTasks(day, tasks);

    renderTasks(day);
}

// Render Tasks
function renderTasks(day) {

    const container = document.getElementById(day + "-tasks");

    if (!container) return;

    const tasks = getTasks(day);

    container.innerHTML = "";

    tasks.forEach((task, index) => {

        container.innerHTML += `
            <div class="task-item">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask('${day}', ${index})"
                >

                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

                <span class="task-text ${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>

                <div class="task-actions">

                    <button onclick="editTask('${day}', ${index})">
                        ✏️
                    </button>

                    <button onclick="deleteTask('${day}', ${index})">
                        🗑
                    </button>

                </div>

            </div>
        `;

    });

}