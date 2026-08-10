// ==========================================
// Goals
// ==========================================

// Goals State
let goals = JSON.parse(localStorage.getItem("goals")) || [];

// ==========================================
// Save Goals
// ==========================================

function saveGoals() {
    localStorage.setItem("goals", JSON.stringify(goals));
}

// ==========================================
// Add Goal
// ==========================================

function addGoal() {

    const nameInput = document.getElementById("goalName");
    const targetInput = document.getElementById("goalTarget");

    if (!nameInput || !targetInput) return;

    const name = nameInput.value.trim();
    const target = Number(targetInput.value);

    if (name === "" || target <= 0) {

        if (typeof showToast === "function") {
            showToast(
                "Goal Error",
                "Enter a goal name and target."
            );
        }

        return;
    }

    const habitName = prompt(
        "Link this goal to which habit?\nType the habit exactly."
    );

    goals.push({
        name: name,
        target: target,
        progress: 0,
        linkedHabit: habitName || ""
    });

    saveGoals();

    nameInput.value = "";
    targetInput.value = "";

    renderGoals();
}

// ==========================================
// Delete Goal
// ==========================================

function deleteGoal(index) {

    goals.splice(index, 1);

    saveGoals();

    renderGoals();
}

// ==========================================
// Update Goal Progress
// ==========================================

function updateGoal(index) {

    if (!goals[index]) return;

    goals[index].progress++;

    if (goals[index].progress > goals[index].target) {
        goals[index].progress = goals[index].target;
    }

    saveGoals();

    renderGoals();
}

// ==========================================
// Render Goals
// ==========================================

function renderGoals() {

    const container = document.getElementById("goalList");

    if (!container) return;

    container.innerHTML = "";

    goals.forEach((goal, index) => {

        const percent =
            goal.target === 0
                ? 0
                : Math.round((goal.progress / goal.target) * 100);

        container.innerHTML += `
            <div class="goal-item">

                <div class="goal-header">
                    <strong>${goal.name}</strong>
                    <span>${goal.progress}/${goal.target}</span>
                </div>

                <div class="goal-bar">
                    <div class="goal-fill" style="width:${percent}%"></div>
                </div>

                <br>

                <button onclick="updateGoal(${index})">
                    + Progress
                </button>

                <button onclick="deleteGoal(${index})">
                    🗑 Delete
                </button>

            </div>
        `;
    });
}

// ==========================================
// Update Goals From Habit
// ==========================================

function updateGoalsFromHabit(habit) {

    goals.forEach(goal => {

        if (
            goal.linkedHabit === habit &&
            goal.progress < goal.target
        ) {

            goal.progress++;

            if (
                goal.progress === goal.target &&
                typeof unlockAchievement === "function"
            ) {
                unlockAchievement("goalCrusher");
            }
        }
    });

    saveGoals();

    renderGoals();
}

// ==========================================
// Initialize
// ==========================================

renderGoals();