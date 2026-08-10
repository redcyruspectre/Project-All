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