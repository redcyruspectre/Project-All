class Task {
    constructor(title) {
        if (this.constructor === Task) {
            throw new Error("Abstract Class 'Task' cannot be instantiated directly");
        }
        this.title = title;
        this.isCompleted = false;
    }

    render() {
        throw new Error("Method 'render()' must be implemented by subclasses");
    }

    toggleStatus() {
        this.isCompleted = !this.isCompleted;
    }
}


class PersonalTask extends Task {
    constructor(title, priority = "Normal") {
        super(title);
        this.priority = priority;
        this.listItem = null; // store reference to <li>
    }

    render() {
        const taskList = document.getElementById("task-list");

        // If already rendered, just update it
        if (this.listItem) {
            this.updateItem();
            return;
        }

        const item = document.createElement("li");
        this.listItem = item;
        this.updateItem();
        taskList.appendChild(item);
    }

    updateItem() {
        const btnLabel = this.isCompleted ? "Undo" : "Mark as Done";
        this.listItem.innerHTML = `
            <strong>${this.title}</strong> <br>
            <i>Done: ${this.isCompleted ? "Yes" : "No"}</i>
            <button class="btn-toggle">  ${btnLabel}</button>
        `;

        // Add button click listener
        this.listItem.querySelector(".btn-toggle").addEventListener("click", () => {
            this.toggleStatus();
            this.updateItem(); // re-render just this item
        });
    }
}


function addTask() {
    const textField = document.getElementById("txt-title");
    let title = textField.value;

    if (title.trim() === "") return;

    const newTask = new PersonalTask(title);
    newTask.render();
    textField.value = "";
}


document.getElementById("btn-add").addEventListener("click", addTask);
document.getElementById("txt-title").addEventListener("keydown", (event) => {
    if (event.key === "Enter")
        addTask();
});