// ==========================================
// Storage Helpers
// ==========================================


// ==========================================
// HABITS
// ==========================================

// Get all habits
function getHabits() {

    return JSON.parse(
        localStorage.getItem("habits")
    ) || [];

}


// Save habits
function saveHabits() {

    localStorage.setItem(
        "habits",
        JSON.stringify(habits)
    );

}


// ==========================================
// WEEKLY HABIT DATA
// ==========================================

// Get checked habits for a weekday
function getDayData(day) {

    return JSON.parse(
        localStorage.getItem(day)
    ) || [];

}


// Save checked habits for a weekday
function saveDayData(day, data) {

    localStorage.setItem(
        day,
        JSON.stringify(data)
    );

}


// ==========================================
// DATE-BASED HABIT HISTORY
// ==========================================

// Get checked habits for an actual date
function getDateData(date) {

    return JSON.parse(
        localStorage.getItem(
            "habit-date-" + date
        )
    ) || [];

}


// Save checked habits for an actual date
function saveDateData(date, data) {

    localStorage.setItem(
        "habit-date-" + date,
        JSON.stringify(data)
    );

}


// ==========================================
// TODAY'S DATE
// ==========================================

function getTodayKey() {

    const now = new Date();

    const year =
        now.getFullYear();

    const month =
        String(
            now.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            now.getDate()
        ).padStart(2, "0");

    return (
        year +
        "-" +
        month +
        "-" +
        day
    );

}


// ==========================================
// YESTERDAY'S DATE
// ==========================================

function getYesterdayKey() {

    const date =
        new Date();

    date.setDate(
        date.getDate() - 1
    );

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");

    return (
        year +
        "-" +
        month +
        "-" +
        day
    );

}


// ==========================================
// SAVE TODAY'S HABIT PROGRESS
// ==========================================

function saveTodayData(data) {

    saveDateData(
        getTodayKey(),
        data
    );

}


// ==========================================
// GET TODAY'S HABIT PROGRESS
// ==========================================

function getTodayData() {

    return getDateData(
        getTodayKey()
    );

}


// ==========================================
// GOALS
// ==========================================

// Get goals
function getGoals() {

    return JSON.parse(
        localStorage.getItem("goals")
    ) || [];

}


// Save goals
function saveGoals() {

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

}
// ==========================================
// Weekly Reset
// ==========================================

function checkWeeklyReset() {

    const today = new Date();

    // Find Monday of this week
    const monday = new Date(today);

    const day = monday.getDay();

    const diff =
        day === 0
            ? -6
            : 1 - day;

    monday.setDate(
        monday.getDate() + diff
    );

    const weekKey =
        monday.toISOString().split("T")[0];

    const lastReset =
        localStorage.getItem(
            "lastResetWeek"
        );

    // First time running the system
    if (!lastReset) {

        localStorage.setItem(
            "lastResetWeek",
            weekKey
        );

        return;
    }

    // New week detected
    if (lastReset !== weekKey) {

        // Clear weekly habit completion
        days.forEach(day => {

            saveDayData(
                day,
                []
            );

        });

        // Allow habits to earn XP again
        if (
            typeof resetWeeklyXP === "function"
        ) {

            resetWeeklyXP();

        }

        localStorage.setItem(
            "lastResetWeek",
            weekKey
        );

    }

}