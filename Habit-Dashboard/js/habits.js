// ==========================================
// Habit Management
// ==========================================

// ==========================================
// DELETE HABIT
// ==========================================

function deleteHabit(index) {

    if (!confirm("Delete this habit?")) return;

    habits.splice(index, 1);

    saveHabits();

    renderHabitManager();
    renderDays();

}


// ==========================================
// EDIT HABIT
// ==========================================

function editHabit(index) {

    const oldHabit = habits[index];

    const newHabit = prompt(
        "Rename Habit",
        oldHabit
    );

    if (newHabit === null) return;

    const value = newHabit.trim();

    if (value === "") {

        alert(
            "Habit name cannot be empty."
        );

        return;

    }

    if (
        habits.includes(value) &&
        value !== oldHabit
    ) {

        alert(
            "Habit already exists."
        );

        return;

    }

    habits[index] = value;

    saveHabits();


    // Update existing weekly data
    days.forEach(day => {

        let checked =
            getDayData(day);

        checked =
            checked.map(habit =>
                habit === oldHabit
                    ? value
                    : habit
            );

        saveDayData(
            day,
            checked
        );

    });


    renderHabitManager();
    renderDays();

}


// ==========================================
// RENDER HABIT MANAGER
// ==========================================

function renderHabitManager() {

    const manager =
        document.getElementById(
            "habitManagerList"
        );

    if (!manager) return;

    manager.innerHTML = "";


    habits.forEach(
        (habit, index) => {

            manager.innerHTML += `

                <div class="manager-item">

                    <span>
                        ${habit}
                    </span>

                    <div class="manager-actions">

                        <button
                            onclick="editHabit(${index})"
                        >
                            ✏️
                        </button>

                        <button
                            onclick="deleteHabit(${index})"
                        >
                            🗑
                        </button>

                    </div>

                </div>

            `;

        }
    );

}


// ==========================================
// RENDER DAYS
// ==========================================

function renderDays() {

    days.forEach(day => {

        const container =
            document.getElementById(day);

        if (!container) return;

        container.innerHTML = "";


        const checkedHabits =
            getDayData(day);


        habits.forEach(habit => {

            container.innerHTML += `

                <label class="habit-item">

                    <input
                        type="checkbox"

                        ${
                            checkedHabits.includes(habit)
                                ? "checked"
                                : ""
                        }

                        onchange="
                            toggleHabit(
                                '${day}',
                                '${habit}'
                            )
                        "
                    >

                    ${habit}

                </label>

            `;

        });


        // IMPORTANT:
        // updateDayProgress() was removed
        // because that function does not exist.


        // Keep task rendering if available
        if (
            typeof renderTasks ===
            "function"
        ) {

            renderTasks(day);

        }

    });


    updateDashboardStats();

    updateDayStreak();

}


// ==========================================
// TOGGLE HABIT
// ==========================================

function toggleHabit(day, habit) {

    let checkedHabits =
        getDayData(day);


    const wasChecked =
        checkedHabits.includes(habit);


    // ==========================================
    // UNCHECK
    // ==========================================

    if (wasChecked) {

        checkedHabits =
            checkedHabits.filter(
                item => item !== habit
            );

    }


    // ==========================================
    // CHECK
    // ==========================================

    else {

        checkedHabits.push(habit);


        // Give XP only once
        // for this habit on this day

        if (
            typeof rewardHabit ===
            "function"
        ) {

            rewardHabit(
                day,
                habit,
                10
            );

        }

    }


    // ==========================================
    // SAVE WEEKLY DATA
    // ==========================================

    saveDayData(
        day,
        checkedHabits
    );


    // ==========================================
    // SAVE ACTUAL DATE HISTORY
    // ==========================================

    const today =
        new Date()
            .toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            )
            .toLowerCase();


    if (day === today) {

        saveDateData(
            getTodayKey(),
            checkedHabits
        );

    }


    // ==========================================
    // GOALS & ACHIEVEMENTS
    // ==========================================

    if (!wasChecked) {

        if (
            typeof updateGoalsFromHabit ===
            "function"
        ) {

            updateGoalsFromHabit(
                habit
            );

        }


        if (
            typeof unlockAchievement ===
            "function"
        ) {

            unlockAchievement(
                "firstHabit"
            );

        }

    }


    // ==========================================
    // UPDATE UI
    // ==========================================

    renderDays();

    updateDashboardStats();

    if (
        typeof updateWeeklyChart ===
        "function"
    ) {

        updateWeeklyChart();

    }


    if (
        typeof refreshCalendar ===
        "function"
    ) {

        refreshCalendar();

    }


    updateDayStreak();

}


// ==========================================
// UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboardStats() {

    const active =
        document.getElementById(
            "activeHabits"
        );


    if (active) {

        active.textContent =
            habits.length;

    }


    const totalHabits =
        habits.length *
        days.length;


    let completedHabits = 0;

    let bestPercent = 0;


    days.forEach(day => {

        const checked =
            getDayData(day);


        completedHabits +=
            checked.length;


        const percent =
            habits.length === 0
                ? 0
                : Math.round(
                    checked.length /
                    habits.length *
                    100
                );


        if (
            percent >
            bestPercent
        ) {

            bestPercent =
                percent;

        }

    });


    // ==========================================
    // OVERALL PROGRESS
    // ==========================================

    const overall =
        document.getElementById(
            "overall-progress"
        );


    if (overall) {

        const percent =
            totalHabits === 0
                ? 0
                : Math.round(
                    completedHabits /
                    totalHabits *
                    100
                );


        overall.style.background = `

            conic-gradient(
                #2563eb ${percent}%,
                #e5e7eb ${percent}%
            )

        `;


        overall.textContent =
            percent + "%";

    }


    // ==========================================
    // BEST DAY
    // ==========================================

    const best =
        document.getElementById(
            "bestDay"
        );


    if (best) {

        best.textContent =
            bestPercent + "%";

    }

}


// ==========================================
// UPDATE DAY STREAK
// ==========================================

function updateDayStreak() {

    const streakElement =
        document.getElementById(
            "dayStreak"
        );


    if (!streakElement) return;


    const today =
        new Date()
            .toLocaleDateString(
                "en-US",
                {
                    weekday:
                        "long"
                }
            )
            .toLowerCase();


    const checked =
        getDayData(today);


    const completedToday =
        habits.length > 0 &&
        checked.length ===
        habits.length;


    let streak =
        Number(
            localStorage.getItem(
                "currentStreak"
            )
        ) || 0;


    const lastCompleted =
        localStorage.getItem(
            "lastCompleted"
        );


    const todayKey =
        getTodayKey();


    const yesterdayKey =
        getYesterdayKey();


    if (completedToday) {

        if (
            lastCompleted ===
            todayKey
        ) {

            // Already counted today.

        }

        else if (
            lastCompleted ===
            yesterdayKey
        ) {

            streak++;

        }

        else {

            streak = 1;

        }


        localStorage.setItem(
            "currentStreak",
            streak
        );


        localStorage.setItem(
            "lastCompleted",
            todayKey
        );

    }


    streakElement.textContent =
        streak;


    if (
        streak >= 7 &&
        typeof unlockAchievement ===
        "function"
    ) {

        unlockAchievement(
            "weekWarrior"
        );

    }

}