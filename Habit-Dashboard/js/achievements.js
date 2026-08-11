// ==========================================
// Habit Dashboard - Achievements
// ==========================================

// ==========================================
// ACHIEVEMENT DEFINITIONS
// ==========================================

const achievements = {

    firstHabit: {
        id: "firstHabit",
        icon: "🌱",
        name: "First Step",
        description: "Complete your first habit."
    },

    threeDayStreak: {
        id: "threeDayStreak",
        icon: "🔥",
        name: "Getting Consistent",
        description: "Reach a 3-day streak."
    },

    weekWarrior: {
        id: "weekWarrior",
        icon: "⚡",
        name: "Week Warrior",
        description: "Reach a 7-day streak."
    },

    perfectDay: {
        id: "perfectDay",
        icon: "💯",
        name: "Perfect Day",
        description: "Complete every habit in one day."
    },

    fiftyCompletions: {
        id: "fiftyCompletions",
        icon: "🎯",
        name: "Habit Master",
        description: "Complete 50 habits."
    },

    hundredCompletions: {
        id: "hundredCompletions",
        icon: "🏆",
        name: "Century",
        description: "Complete 100 habits."
    },

    level5: {
        id: "level5",
        icon: "🚀",
        name: "Level 5",
        description: "Reach Level 5."
    },

    level10: {
        id: "level10",
        icon: "👑",
        name: "Level 10",
        description: "Reach Level 10."
    }

};


// ==========================================
// GET UNLOCKED ACHIEVEMENTS
// ==========================================

function getUnlockedAchievements() {

    return JSON.parse(
        localStorage.getItem(
            "achievements"
        )
    ) || [];

}


// ==========================================
// SAVE UNLOCKED ACHIEVEMENTS
// ==========================================

function saveUnlockedAchievements(
    unlocked
) {

    localStorage.setItem(
        "achievements",
        JSON.stringify(unlocked)
    );

}


// ==========================================
// UNLOCK ACHIEVEMENT
// ==========================================

function unlockAchievement(id) {

    const achievement =
        achievements[id];

    if (!achievement) {
        return;
    }


    const unlocked =
        getUnlockedAchievements();


    // Already unlocked

    if (
        unlocked.includes(id)
    ) {

        return;

    }


    unlocked.push(id);

    saveUnlockedAchievements(
        unlocked
    );


    // Show notification

    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            "🏆 Achievement Unlocked!",
            achievement.name
        );

    }


    renderAchievements();

}


// ==========================================
// CHECK ACHIEVEMENTS
// ==========================================

function checkAchievements() {

    if (
        typeof habits ===
        "undefined"
    ) {

        return;

    }


    const unlocked =
        getUnlockedAchievements();


    // ======================================
    // FIRST HABIT
    // ======================================

    let totalCompleted = 0;


    progressDays.forEach(day => {

        totalCompleted +=
            getDayData(day).length;

    });


    if (
        totalCompleted >= 1
    ) {

        unlockAchievement(
            "firstHabit"
        );

    }


    // ======================================
    // 50 COMPLETIONS
    // ======================================

    if (
        totalCompleted >= 50
    ) {

        unlockAchievement(
            "fiftyCompletions"
        );

    }


    // ======================================
    // 100 COMPLETIONS
    // ======================================

    if (
        totalCompleted >= 100
    ) {

        unlockAchievement(
            "hundredCompletions"
        );

    }


    // ======================================
    // PERFECT DAY
    // ======================================

    if (
        habits.length > 0
    ) {

        progressDays.forEach(day => {

            const completed =
                getDayData(day).length;


            if (
                completed >=
                habits.length
            ) {

                unlockAchievement(
                    "perfectDay"
                );

            }

        });

    }


    // ======================================
    // STREAK ACHIEVEMENTS
    // ======================================

    const streak =
        Number(
            localStorage.getItem(
                "currentStreak"
            )
        ) || 0;


    if (
        streak >= 3
    ) {

        unlockAchievement(
            "threeDayStreak"
        );

    }


    if (
        streak >= 7
    ) {

        unlockAchievement(
            "weekWarrior"
        );

    }


    // ======================================
    // LEVEL ACHIEVEMENTS
    // ======================================

    const currentLevel =
        typeof level !== "undefined"
            ? level
            : Number(
                localStorage.getItem(
                    "level"
                )
            ) || 1;


    if (
        currentLevel >= 5
    ) {

        unlockAchievement(
            "level5"
        );

    }


    if (
        currentLevel >= 10
    ) {

        unlockAchievement(
            "level10"
        );

    }

}


// ==========================================
// RENDER ACHIEVEMENTS
// ==========================================

function renderAchievements() {

    const container =
        document.getElementById(
            "achievementsList"
        );


    if (!container) {
        return;
    }


    const unlocked =
        getUnlockedAchievements();


    container.innerHTML = "";


    Object.values(
        achievements
    ).forEach(achievement => {

        const isUnlocked =
            unlocked.includes(
                achievement.id
            );


        container.innerHTML += `

            <div class="
                achievement-card
                ${isUnlocked
                    ? "unlocked"
                    : "locked"}
            ">

                <div class="achievement-icon">

                    ${
                        isUnlocked
                            ? achievement.icon
                            : "🔒"
                    }

                </div>


                <div class="achievement-info">

                    <h3>
                        ${achievement.name}
                    </h3>

                    <p>
                        ${achievement.description}
                    </p>

                </div>


                <div class="achievement-status">

                    ${
                        isUnlocked
                            ? "Unlocked"
                            : "Locked"
                    }

                </div>

            </div>

        `;

    });

}


// ==========================================
// INITIALIZE ACHIEVEMENTS
// ==========================================

function initializeAchievements() {

    checkAchievements();

    renderAchievements();

}


// ==========================================
// REFRESH ACHIEVEMENTS
// ==========================================

function refreshAchievements() {

    checkAchievements();

    renderAchievements();

}


// ==========================================
// PAGE LOADED
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeAchievements();

    }
);