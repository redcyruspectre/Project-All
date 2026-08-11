// ==========================================
// HABIT MANAGEMENT
// ==========================================


// ==========================================
// DELETE HABIT
// ==========================================

function deleteHabit(index) {

    if (!confirm("Delete this habit?")) {
        return;
    }

    habits.splice(index, 1);

    saveHabits();

    renderHabitManager();
    renderDays();

    updateDashboardStats();
    updateDayStreak();

    if (typeof updateWeeklyChart === "function") {
        updateWeeklyChart();
    }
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

    if (newHabit === null) {
        return;
    }

    const value = newHabit.trim();

    if (value === "") {

        alert("Habit name cannot be empty.");

        return;
    }

    if (
        habits.includes(value) &&
        value !== oldHabit
    ) {

        alert("Habit already exists.");

        return;
    }

    habits[index] = value;

    saveHabits();


    // Update existing weekly data
    days.forEach(day => {

        let checked = getDayData(day);

        checked = checked.map(habit =>
            habit === oldHabit
                ? value
                : habit
        );

        saveDayData(day, checked);

    });


    // Update XP reward records
    days.forEach(day => {

        if (!xpRewards[day]) {
            return;
        }

        xpRewards[day] =
            xpRewards[day].map(habit =>
                habit === oldHabit
                    ? value
                    : habit
            );

    });

    saveXPRewards();


    renderHabitManager();
    renderDays();

    updateDashboardStats();
    updateDayStreak();

    if (typeof updateWeeklyChart === "function") {
        updateWeeklyChart();
    }
}


// ==========================================
// RENDER HABIT MANAGER
// ==========================================

function renderHabitManager() {

    const manager =
        document.getElementById(
            "habitManagerList"
        );

    if (!manager) {
        return;
    }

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

        if (!container) {
            return;
        }


        container.innerHTML = "";


        const checkedHabits =
            getDayData(day);


        // ==================================
        // HABITS
        // ==================================

        habits.forEach(habit => {

            const isChecked =
                checkedHabits.includes(habit);


            container.innerHTML += `

                <label class="habit-item">

                    <input
                        type="checkbox"

                        ${isChecked ? "checked" : ""}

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


        // ==================================
        // DAILY PROGRESS
        // ==================================

        updateDayProgress(day);


        // ==================================
        // TASKS
        // ==================================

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

    let data =
        getDayData(day);


    const index =
        data.indexOf(habit);


    // ======================================
    // CHECK HABIT
    // ======================================

    if (index === -1) {

        // Add habit to the day
        data.push(habit);

        saveDayData(
            day,
            data
        );


        // ==================================
        // GIVE XP
        // ONLY ONCE FOR THIS DAY + HABIT
        // ==================================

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


    // ======================================
    // UNCHECK HABIT
    // ======================================

    else {

        // Remove habit from the day
        data.splice(
            index,
            1
        );

        saveDayData(
            day,
            data
        );


        // ==================================
        // REMOVE THE XP
        // ==================================

        if (
            xpRewards[day] &&
            xpRewards[day].includes(habit)
        ) {

            /*
             * IMPORTANT:
             *
             * We remove the XP,
             * BUT we DO NOT remove
             * the reward record.
             *
             * This prevents:
             *
             * CHECK
             * +10 XP
             *
             * UNCHECK
             * -10 XP
             *
             * CHECK AGAIN
             * NO extra XP
             *
             * So the user cannot
             * farm XP by clicking
             * the same habit repeatedly.
             */

            addXP(-10);

        }

    }


    // ======================================
    // SAVE TODAY'S REAL DATE DATA
    // ======================================

    const today =
        new Date()
            .toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            )
            .toLowerCase();


    if (
        day === today &&
        typeof saveDateData ===
        "function"
    ) {

        saveDateData(
            getTodayKey(),
            data
        );

    }


    // ======================================
    // GOALS
    // ======================================

    if (
        index === -1 &&
        typeof updateGoalsFromHabit ===
        "function"
    ) {

        updateGoalsFromHabit(
            habit
        );

    }


    // ======================================
    // ACHIEVEMENT
    // ======================================

    if (
        index === -1 &&
        typeof unlockAchievement ===
        "function"
    ) {

        unlockAchievement(
            "firstHabit"
        );

    }


    // ======================================
    // REFRESH EVERYTHING
    // ======================================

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

    if (
        typeof updateXPUI ===
        "function"
    ) {

        updateXPUI();

    }

}


// ==========================================
// UPDATE DAILY PROGRESS
// ==========================================

function updateDayProgress(day) {

    const progress =
        document.getElementById(
            day + "-progress"
        );


    const completed =
        document.getElementById(
            day + "-completed"
        );


    const left =
        document.getElementById(
            day + "-left"
        );


    if (!progress) {
        return;
    }


    const checkedHabits =
        getDayData(day);


    const totalHabits =
        habits.length;


    const completedCount =
        checkedHabits.length;


    const percent =
        totalHabits === 0
            ? 0
            : Math.round(
                completedCount /
                totalHabits *
                100
            );


    // ======================================
    // PERCENTAGE
    // ======================================

    progress.textContent =
        percent + "%";


    // ======================================
    // PROGRESS RING
    // ======================================

    progress.style.background = `
        conic-gradient(
            #4f46e5 ${percent}%,
            #e5e7eb ${percent}%
        )
    `;


    // ======================================
    // COMPLETED
    // ======================================

    if (completed) {

        completed.textContent =
            completedCount;

    }


    // ======================================
    // LEFT
    // ======================================

    if (left) {

        left.textContent =
            Math.max(
                totalHabits -
                completedCount,
                0
            );

    }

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


    // ======================================
    // OVERALL PROGRESS
    // ======================================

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


    // ======================================
    // BEST DAY
    // ======================================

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


    if (!streakElement) {
        return;
    }


    const today =
        new Date()
            .toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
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