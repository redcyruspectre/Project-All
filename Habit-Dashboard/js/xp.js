// ==========================================
// XP and Level System
// ==========================================

let level = Number(localStorage.getItem("level")) || 1;
let xp = Number(localStorage.getItem("xp")) || 0;

const XP_REQUIRED = 100;

// Stores which habits already gave XP
// Example:
// {
//   monday:["Exercise","Reading"],
//   tuesday:["Coding"]
// }

let xpRewards =
JSON.parse(localStorage.getItem("xpRewards")) || {};

function saveXPRewards() {
    localStorage.setItem(
        "xpRewards",
        JSON.stringify(xpRewards)
    );
}

// ==========================================
// Give XP ONLY ONCE per habit per day
// ==========================================

function rewardHabit(day, habit, amount = 10) {

    if (!xpRewards[day]) {
        xpRewards[day] = [];
    }

    if (xpRewards[day].includes(habit)) {
        return;
    }

    xpRewards[day].push(habit);

    saveXPRewards();

    addXP(amount);
}

// ==========================================
// Add XP
// ==========================================

function addXP(amount) {

    xp += amount;

    while (xp >= XP_REQUIRED) {

        xp -= XP_REQUIRED;

        level++;

        if (
            level >= 10 &&
            typeof unlockAchievement === "function"
        ) {
            unlockAchievement("level10");
        }

        if (
            typeof showToast === "function"
        ) {
            showToast(
                "🎉 Level Up!",
                "You reached Level " + level
            );
        }

        if (
            typeof showNotification === "function"
        ) {
            showNotification(
                "🎉 Level Up!",
                "You reached Level " + level
            );
        }

    }

    localStorage.setItem("xp", xp);
    localStorage.setItem("level", level);

    updateXPUI();
}
// ==========================================
// Add / Remove XP
// ==========================================

function addXP(amount) {

    xp += amount;


    // ==========================================
    // LEVEL UP
    // ==========================================

    while (xp >= XP_REQUIRED) {

        xp -= XP_REQUIRED;

        level++;

        if (
            level >= 10 &&
            typeof unlockAchievement === "function"
        ) {

            unlockAchievement("level10");

        }

        if (
            typeof showToast === "function"
        ) {

            showToast(
                "🎉 Level Up!",
                "You reached Level " + level
            );

        }

        if (
            typeof showNotification === "function"
        ) {

            showNotification(
                "🎉 Level Up!",
                "You reached Level " + level
            );

        }

    }


    // ==========================================
    // LEVEL DOWN
    // ==========================================

    while (xp < 0 && level > 1) {

        level--;

        xp += XP_REQUIRED;

    }


    // ==========================================
    // NEVER GO BELOW LEVEL 1
    // ==========================================

    if (level === 1 && xp < 0) {

        xp = 0;

    }


    // ==========================================
    // SAVE
    // ==========================================

    localStorage.setItem(
        "xp",
        xp
    );

    localStorage.setItem(
        "level",
        level
    );


    // ==========================================
    // UPDATE UI
    // ==========================================

    updateXPUI();
}
// ==========================================
// Reset XP rewards
// Call this whenever you start a NEW WEEK
// ==========================================

function resetWeeklyXP() {

    xpRewards = {};

    saveXPRewards();

}

// ==========================================
// Update XP UI
// ==========================================

function updateXPUI() {

    const levelText =
        document.getElementById("userLevel");

    const xpText =
        document.getElementById("userXP");

    const fill =
        document.getElementById("xpFill");

    if (levelText) {
        levelText.textContent = level;
    }

    if (xpText) {
        xpText.textContent =
            xp + " / " + XP_REQUIRED;
    }

    if (fill) {
        fill.style.width =
            (xp / XP_REQUIRED * 100) + "%";
    }

}

updateXPUI();