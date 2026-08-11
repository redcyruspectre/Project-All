// ==========================================
// Habit Dashboard - Progress & Analytics
// ==========================================

// ==========================================
// WEEKLY PROGRESS
// ==========================================

const progressDays = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday"
];

const progressLabels = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
];


// ==========================================
// GET DAILY PERCENTAGE
// ==========================================

function getDayPercentage(day) {

    if (
        typeof habits === "undefined" ||
        habits.length === 0
    ) {
        return 0;
    }

    const checkedHabits =
        getDayData(day);

    return Math.round(
        checkedHabits.length /
        habits.length *
        100
    );
}


// ==========================================
// GET WEEKLY DATA
// ==========================================

function getWeeklyProgress() {

    return progressDays.map(function(day) {

        return getDayPercentage(day);

    });

}


// ==========================================
// WEEKLY CHART
// ==========================================

function updateWeeklyChart() {

    const canvas =
        document.getElementById("weeklyChart");

    if (!canvas) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.warn(
            "Chart.js is not loaded."
        );
        return;
    }

    const data =
        getWeeklyProgress();


    // Destroy existing chart
    if (window.weeklyProgressChart) {

        window.weeklyProgressChart.destroy();

    }


    // Create new chart
    window.weeklyProgressChart =
        new Chart(canvas, {

            type: "bar",

            data: {

                labels: progressLabels,

                datasets: [{

                    label: "Completion %",

                    data: data,

                    borderWidth: 2,

                    borderRadius: 8,

                    maxBarThickness: 55

                }]

            },


            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true,

                        max: 100,

                        ticks: {

                            callback:
                                function(value) {

                                    return value + "%";

                                }

                        }

                    }

                },

                plugins: {

                    legend: {

                        display: true

                    }

                }

            }

        });

}


// ==========================================
// ANALYTICS STATISTICS
// ==========================================

function updateAnalyticsStats() {

    // --------------------------------------
    // Active Habits
    // --------------------------------------

    const activeHabitsEl =
        document.getElementById(
            "activeHabits"
        );

    if (activeHabitsEl) {

        activeHabitsEl.textContent =
            typeof habits !== "undefined"
                ? habits.length
                : 0;

    }


    // --------------------------------------
    // Weekly Percentages
    // --------------------------------------

    const percentages =
        getWeeklyProgress();


    // --------------------------------------
    // Best Day
    // --------------------------------------

    const bestDay =
        Math.max(
            ...percentages,
            0
        );

    const bestDayEl =
        document.getElementById(
            "bestDay"
        );

    if (bestDayEl) {

        bestDayEl.textContent =
            bestDay + "%";

    }


    // --------------------------------------
    // Overall Progress
    // --------------------------------------

    const total =
        percentages.reduce(
            function(sum, value) {

                return sum + value;

            },
            0
        );


    const overall =
        percentages.length > 0
            ? Math.round(
                total /
                percentages.length
            )
            : 0;


    const overallEl =
        document.getElementById(
            "overall-progress"
        );


    if (overallEl) {

        overallEl.textContent =
            overall + "%";

    }


    // --------------------------------------
    // Level
    // --------------------------------------

    const levelEl =
        document.getElementById(
            "userLevel"
        );


    if (levelEl) {

        levelEl.textContent =
            typeof level !== "undefined"
                ? level
                : 1;

    }


    // --------------------------------------
    // XP
    // --------------------------------------

    const xpEl =
        document.getElementById(
            "userXP"
        );


    if (xpEl) {

        const currentXP =
            typeof xp !== "undefined"
                ? xp
                : 0;


        xpEl.textContent =
            currentXP + " / 100";

    }


    // --------------------------------------
    // XP Progress Bar
    // --------------------------------------

    const xpFill =
        document.getElementById(
            "xpFill"
        );


    if (xpFill) {

        const currentXP =
            typeof xp !== "undefined"
                ? xp
                : 0;


        const xpPercent =
            Math.min(
                Math.max(
                    currentXP,
                    0
                ),
                100
            );


        xpFill.style.width =
            xpPercent + "%";

    }

}


// ==========================================
// DAY STREAK
// ==========================================

function updateDayStreak() {

    const dayStreakEl =
        document.getElementById(
            "dayStreak"
        );


    if (!dayStreakEl) {
        return;
    }


    if (
        typeof habits === "undefined" ||
        habits.length === 0
    ) {

        dayStreakEl.textContent = "0";

        return;

    }


    const dayNames = [

        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"

    ];


    const today =
        new Date();


    let currentIndex =
        today.getDay();


    let streak = 0;


    for (
        let i = 0;
        i < 7;
        i++
    ) {

        const day =
            dayNames[currentIndex];


        const checked =
            getDayData(day).length;


        if (checked === 0) {

            break;

        }


        streak++;


        currentIndex--;


        if (currentIndex < 0) {

            currentIndex = 6;

        }

    }


    dayStreakEl.textContent =
        streak;

}


// ==========================================
// UPDATE EVERYTHING
// ==========================================

function updateProgressDashboard() {

    updateWeeklyChart();

    updateAnalyticsStats();

    updateDayStreak();

}


// ==========================================
// REFRESH WEEKLY PROGRESS
// ==========================================

function refreshWeeklyProgress() {

    updateWeeklyChart();

}


// ==========================================
// PAGE READY
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateProgressDashboard();

    }
);