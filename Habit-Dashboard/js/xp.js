// ==========================================
// XP AND LEVEL SYSTEM
// ==========================================

let level = Number(localStorage.getItem("level")) || 1;
let xp = Number(localStorage.getItem("xp")) || 0;

const XP_REQUIRED = 100;


// ==========================================
// XP REWARD RECORDS
// ==========================================

let xpRewards =
    JSON.parse(localStorage.getItem("xpRewards")) || {};

function saveXPRewards() {

    localStorage.setItem(
        "xpRewards",
        JSON.stringify(xpRewards)
    );

}


// ==========================================
// ADD XP
// ==========================================

function addXP(amount) {

    xp += amount;


    // LEVEL UP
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


    // LEVEL DOWN
    while (
        xp < 0 &&
        level > 1
    ) {

        level--;

        xp += XP_REQUIRED;

    }


    // NEVER BELOW LEVEL 1
    if (
        level === 1 &&
        xp < 0
    ) {

        xp = 0;

    }


    localStorage.setItem(
        "xp",
        xp
    );

    localStorage.setItem(
        "level",
        level
    );


    updateXPUI();

}


// ==========================================
// REWARD HABIT
// ONLY ONCE PER HABIT PER DAY
// ==========================================

function rewardHabit(
    day,
    habit,
    amount = 10
) {

    if (!xpRewards[day]) {

        xpRewards[day] = [];

    }


    // Already rewarded
    if (
        xpRewards[day].includes(habit)
    ) {

        return;

    }


    xpRewards[day].push(habit);

    saveXPRewards();


    addXP(amount);

}


// ==========================================
// REMOVE HABIT XP
// ==========================================

function removeHabitXP(
    day,
    habit,
    amount = 10
) {

    if (!xpRewards[day]) {

        return;

    }


    const index =
        xpRewards[day].indexOf(habit);


    if (index === -1) {

        return;

    }


    xpRewards[day].splice(
        index,
        1
    );

    saveXPRewards();


    addXP(-amount);

}


// ==========================================
// RESET WEEKLY XP REWARD RECORDS
// ==========================================

function resetWeeklyXP() {

    xpRewards = {};

    saveXPRewards();

}


// ==========================================
// UPDATE XP UI
// ==========================================

function updateXPUI() {

    const levelText =
        document.getElementById(
            "userLevel"
        );


    const xpText =
        document.getElementById(
            "userXP"
        );


    const fill =
        document.getElementById(
            "xpFill"
        );


    if (levelText) {

        levelText.textContent =
            level;

    }


    if (xpText) {

        xpText.textContent =
            xp +
            " / " +
            XP_REQUIRED;

    }


    if (fill) {

        fill.style.width =
            (
                xp /
                XP_REQUIRED *
                100
            ) + "%";

    }

}


// ==========================================
// START
// ==========================================

updateXPUI();