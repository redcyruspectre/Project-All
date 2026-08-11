// ==========================================
// DAILY TASKS
// ==========================================

const TASK_DAYS = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday"
];


// ==========================================
// Get Tasks
// ==========================================

function getTasks(day) {

    try {

        return JSON.parse(
            localStorage.getItem(day + "-tasks")
        ) || [];

    } catch (error) {

        console.error("Error loading tasks:", error);

        return [];
    }
}


// ==========================================
// Save Tasks
// ==========================================

function saveTasks(day, tasks) {

    localStorage.setItem(
        day + "-tasks",
        JSON.stringify(tasks)
    );
}


// ==========================================
// Add Task
// ==========================================

function addTask(day) {

    const input = document.getElementById(
        day + "-task-input"
    );

    if (!input) {
        console.error(
            "Task input not found:",
            day + "-task-input"
        );
        return;
    }

    const value = input.value.trim();

    if (value === "") {

        if (typeof showToast === "function") {

            showToast(
                "Task Error",
                "Please enter a task."
            );

        } else {

            alert("Please enter a task.");

        }

        return;
    }


    const priorityInput = prompt(
        "Priority? (High / Medium / Low)",
        "Medium"
    );

    const priority =
        priorityInput
            ? priorityInput.trim()
            : "Medium";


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


// ==========================================
// ADD TASK TO ALL DAYS
// ==========================================

function addTaskToAllDays() {

    // Use Monday's input as the master input
    const input = document.getElementById(
        "monday-task-input"
    );


    if (!input) {

        console.error(
            "Monday task input was not found."
        );

        return;
    }


    const value = input.value.trim();


    if (value === "") {

        if (typeof showToast === "function") {

            showToast(
                "Task Error",
                "Enter a task first."
            );

        } else {

            alert("Enter a task first.");

        }

        return;
    }


    const priorityInput = prompt(
        "Priority? (High / Medium / Low)",
        "Medium"
    );


    const priority =
        priorityInput
            ? priorityInput.trim()
            : "Medium";


    // Add the task to every day
    TASK_DAYS.forEach(function(day) {

        const tasks = getTasks(day);


        tasks.push({

            text: value,

            completed: false,

            priority: priority

        });


        saveTasks(day, tasks);


        renderTasks(day);

    });


    // Clear Monday input
    input.value = "";


    if (typeof showToast === "function") {

        showToast(
            "Task Added",
            `"${value}" was added to Monday through Sunday.`
        );

    } else {

        alert(
            `"${value}" was added to every day.`
        );

    }

}


// ==========================================
// ENTER KEY
// ==========================================

function handleTaskEnter(event, day) {

    if (event.key !== "Enter") {
        return;
    }


    event.preventDefault();


    addTask(day);

}


// ==========================================
// TOGGLE TASK
// ==========================================

function toggleTask(day, index) {

    const tasks = getTasks(day);


    if (!tasks[index]) {
        return;
    }


    tasks[index].completed =
        !tasks[index].completed;


    saveTasks(day, tasks);


    renderTasks(day);

}


// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(day, index) {

    const tasks = getTasks(day);


    if (!tasks[index]) {
        return;
    }


    tasks.splice(index, 1);


    saveTasks(day, tasks);


    renderTasks(day);

}


// ==========================================
// EDIT TASK
// ==========================================

function editTask(day, index) {

    const tasks = getTasks(day);


    if (!tasks[index]) {
        return;
    }


    const value = prompt(
        "Edit Task",
        tasks[index].text
    );


    if (value === null) {
        return;
    }


    const newValue = value.trim();


    if (newValue === "") {

        if (typeof showToast === "function") {

            showToast(
                "Task Error",
                "Task cannot be empty."
            );

        } else {

            alert("Task cannot be empty.");

        }

        return;
    }


    tasks[index].text = newValue;


    saveTasks(day, tasks);


    renderTasks(day);

}


// ==========================================
// RENDER TASKS
// ==========================================

function renderTasks(day) {

    const container = document.getElementById(
        day + "-tasks"
    );


    if (!container) {

        console.error(
            "Task container not found:",
            day + "-tasks"
        );

        return;
    }


    const tasks = getTasks(day);


    container.innerHTML = "";


    tasks.forEach(function(task, index) {

        const priority =
            task.priority || "Medium";


        const taskItem = document.createElement(
            "div"
        );

        taskItem.className = "task-item";


        // Checkbox
        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked =
            task.completed;

        checkbox.addEventListener(
            "change",
            function() {

                toggleTask(day, index);

            }
        );


        // Priority
        const prioritySpan =
            document.createElement("span");

        prioritySpan.className =
            "priority " +
            priority.toLowerCase();

        prioritySpan.textContent =
            priority;


        // Task text
        const textSpan =
            document.createElement("span");

        textSpan.className =
            "task-text";


        if (task.completed) {

            textSpan.classList.add(
                "completed"
            );

        }


        textSpan.textContent =
            task.text;


        // Actions
        const actions =
            document.createElement("div");

        actions.className =
            "task-actions";


        // Edit button
        const editButton =
            document.createElement("button");

        editButton.type = "button";

        editButton.textContent = "✏️";


        editButton.addEventListener(
            "click",
            function() {

                editTask(day, index);

            }
        );


        // Delete button
        const deleteButton =
            document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "🗑";


        deleteButton.addEventListener(
            "click",
            function() {

                deleteTask(day, index);

            }
        );


        actions.appendChild(
            editButton
        );

        actions.appendChild(
            deleteButton
        );


        taskItem.appendChild(
            checkbox
        );

        taskItem.appendChild(
            prioritySpan
        );

        taskItem.appendChild(
            textSpan
        );

        taskItem.appendChild(
            actions
        );


        container.appendChild(
            taskItem
        );

    });


    updateTaskStats(day);

}


// ==========================================
// TASK STATS
// ==========================================

function updateTaskStats(day) {

    const tasks = getTasks(day);


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const left =
        tasks.length - completed;


    const completedElement =
        document.getElementById(
            day + "-completed"
        );


    const leftElement =
        document.getElementById(
            day + "-left"
        );


    if (completedElement) {

        completedElement.textContent =
            completed;

    }


    if (leftElement) {

        leftElement.textContent =
            left;

    }

}


// ==========================================
// RENDER ALL DAYS
// ==========================================

function renderAllTasks() {

    TASK_DAYS.forEach(function(day) {

        renderTasks(day);

    });

}


// ==========================================
// START
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        renderAllTasks();

    }
);