// ==========================================
// Habit Dashboard - Main App
// ==========================================

// Default Habits
let habits =
JSON.parse(
    localStorage.getItem("habits")
) || [
    "Exercise",
    "Reading",
    "Meditation",
    "Water Intake",
    "Sleep",
    "Coding",
    "Journaling",
    "No Social Media"
];

// Days
const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday"
];

// ==========================================
// DO NOT DECLARE:
// level
// xp
// XP_REQUIRED
// goals
// They are declared in their own files.
// ==========================================


// ==========================================
// Add Habit
// ==========================================

const addButton = document.getElementById("addHabit");

if (addButton) {

    addButton.onclick = function () {

        const input = document.getElementById("habitInput");

        const value = input.value.trim();

        if (value === "") {

            showToast(
                "⚠️ Empty Habit",
                "Please enter a habit."
            );

            return;
        }

        if (habits.includes(value)) {

            showToast(
                "⚠️ Habit Exists",
                "That habit already exists."
            );

            return;
        }

        habits.push(value);

        saveHabits();

        input.value = "";

        renderHabitManager();

        renderDays();

    };

}
// ==========================================
// SEARCH HABITS & TASKS
// ==========================================

function searchDashboard() {
    const input = document.getElementById("searchInput");

    if (!input) return;

    const searchTerm = input.value.trim().toLowerCase();

    // Search habits
    document.querySelectorAll(".habit-item").forEach(item => {
        const text = item.textContent.toLowerCase();

        item.style.display =
            text.includes(searchTerm) ? "" : "none";
    });

    // Search tasks
    document.querySelectorAll(".task-item").forEach(item => {
        const text = item.textContent.toLowerCase();

        item.style.display =
            text.includes(searchTerm) ? "" : "none";
    });
}


// ==========================================
// SEARCH KEYBOARD CONTROLS
// ==========================================

function handleSearchKey(event) {

    // Enter = keep the current search
    if (event.key === "Enter") {
        event.preventDefault();
        searchDashboard();
    }

    // Escape = clear search
    if (event.key === "Escape") {
        const input = document.getElementById("searchInput");

        if (input) {
            input.value = "";
            searchDashboard();
            input.blur();
        }
    }
}
// ==========================================
// SETTINGS MODAL
// ==========================================

const habitModal =
    document.getElementById("habitModal");

const closeModal =
    document.getElementById("closeModal");


// Open Settings
const openSettings =
    document.getElementById("openSettings");

if (openSettings) {

    openSettings.addEventListener(
        "click",
        function () {

            if (habitModal) {
                habitModal.style.display = "flex";
            }

        }
    );

}


// Close Settings with X
if (closeModal) {

    closeModal.addEventListener(
        "click",
        function () {

            if (habitModal) {
                habitModal.style.display = "none";
            }

        }
    );

}


// Close when clicking outside the modal
if (habitModal) {

    habitModal.addEventListener(
        "click",
        function (event) {

            if (event.target === habitModal) {

                habitModal.style.display = "none";

            }

        }
    );

}
// ==========================================
// Start Application
// ==========================================

checkWeeklyReset();

renderHabitManager();
renderDays();

updateWeeklyChart();

updateXPUI();

initializeCalendar();

renderGoals();

renderAchievements();

