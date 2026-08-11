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
// WEEKLY RESET
// ==========================================

function checkWeeklyReset() {

    const today =
        new Date();


    // Find Monday of this week
    const monday =
        new Date(today);


    const day =
        monday.getDay();


    const diff =
        day === 0
            ? -6
            : 1 - day;


    monday.setDate(
        monday.getDate() + diff
    );


    const weekKey =
        monday
        .toISOString()
        .split("T")[0];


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
        days.forEach(
            function (day) {

                saveDayData(
                    day,
                    []
                );

            }
        );


        // Allow habits to earn XP again
        if (
            typeof resetWeeklyXP ===
            "function"
        ) {

            resetWeeklyXP();

        }


        localStorage.setItem(
            "lastResetWeek",
            weekKey
        );

    }

}


// ==========================================
// EXPORT ALL APP DATA
// ==========================================

function exportData() {

    const backup = {};


    // Save everything currently stored
    // in localStorage
    for (
        let i = 0;
        i < localStorage.length;
        i++
    ) {

        const key =
            localStorage.key(i);


        backup[key] =
            localStorage.getItem(key);

    }


    const data =
        JSON.stringify(
            backup,
            null,
            2
        );


    const blob =
        new Blob(
            [data],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;


    link.download =
        "kings-mindset-backup.json";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );


    // Show confirmation
    if (
        typeof showToast ===
        "function"
    ) {

        showToast(
            "📤 Data Exported",
            "Your King's Mindset data has been backed up."
        );

    }

}


// ==========================================
// IMPORT APP DATA
// ==========================================

function importData(event) {

    const file =
        event.target.files[0];


    if (!file) {

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function () {

            try {


                const backup =
                    JSON.parse(
                        reader.result
                    );


                if (
                    typeof backup !==
                        "object" ||
                    backup === null
                ) {

                    throw new Error(
                        "Invalid backup file."
                    );

                }


                // Restore every saved item
                Object.keys(
                    backup
                ).forEach(
                    function (key) {

                        localStorage.setItem(
                            key,
                            backup[key]
                        );

                    }
                );


                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "📥 Data Imported",
                        "Your data has been restored. Reloading..."
                    );

                }


                // Reload after the message appears
                setTimeout(
                    function () {

                        location.reload();

                    },
                    800
                );


            } catch (error) {


                console.error(
                    "Import failed:",
                    error
                );


                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "❌ Import Failed",
                        "The selected file is not a valid backup."
                    );

                } else {

                    alert(
                        "Import failed. Invalid backup file."
                    );

                }

            }

        };


    reader.readAsText(
        file
    );


    // Allow the same file to be imported again
    event.target.value = "";

}