// ==========================================
// Achievements
// ==========================================

const achievements = [
    {
        id: "firstHabit",
        title: "First Habit",
        description: "Complete your first habit.",
        icon: "🥉"
    },

    {
        id: "habitMaster",
        title: "Habit Master",
        description: "Complete 100 habits.",
        icon: "🏅"
    },

    {
        id: "weekWarrior",
        title: "Week Warrior",
        description: "Reach a 7-day streak.",
        icon: "🔥"
    },

    {
        id: "goalCrusher",
        title: "Goal Crusher",
        description: "Complete your first goal.",
        icon: "🎯"
    },

    {
        id: "level10",
        title: "Level 10",
        description: "Reach Level 10.",
        icon: "⭐"
    }
];


// ==========================================
// Render Achievements
// ==========================================

function renderAchievements() {

    const container =
        document.getElementById("achievementList");

    if (!container) return;

    container.innerHTML = "";

    achievements.forEach(achievement => {

        const unlocked =
            localStorage.getItem(achievement.id) === "true";

        container.innerHTML += `

            <div class="achievement ${
                unlocked
                    ? "unlocked"
                    : "locked"
            }">

                <div>

                    <h4>
                        ${achievement.icon}
                        ${achievement.title}
                    </h4>

                    <small>
                        ${achievement.description}
                    </small>

                </div>

                <strong>

                    ${
                        unlocked
                            ? "Unlocked"
                            : "Locked"
                    }

                </strong>

            </div>

        `;

    });

}


// ==========================================
// Unlock Achievement
// ==========================================

function unlockAchievement(id) {

    if (
        localStorage.getItem(id) === "true"
    ) {

        return;

    }

    localStorage.setItem(
        id,
        "true"
    );

    const achievement =
        achievements.find(
            achievement =>
                achievement.id === id
        );

    if (
        typeof showToast === "function"
    ) {

        showToast(

            "🏆 Achievement Unlocked!",

            achievement
                ? achievement.title
                : "New achievement"

        );

    }

    renderAchievements();

}


// ==========================================
// Start Achievements
// ==========================================

renderAchievements();