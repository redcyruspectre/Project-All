// ==========================================
// Habit Dashboard - Calendar
// ==========================================

let calendar = null;


// ==========================================
// Get Progress For A Date
// ==========================================

function getCalendarProgress(dateString) {

    const data = getDateData(dateString);

    if (
        typeof habits === "undefined" ||
        habits.length === 0
    ) {
        return 0;
    }

    return Math.round(
        data.length /
        habits.length *
        100
    );
}


// ==========================================
// Get Color Based On Progress
// ==========================================

function getProgressColor(percent) {

    if (percent === 0) {
        return "#e5e7eb";
    }

    if (percent < 25) {
        return "#fca5a5";
    }

    if (percent < 50) {
        return "#fcd34d";
    }

    if (percent < 75) {
        return "#86efac";
    }

    return "#22c55e";
}


// ==========================================
// Get Calendar Events
// ==========================================

function getCalendarEvents() {

    const events = [];

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();

    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    // Loop through every day of this month

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const date =
            new Date(
                year,
                month,
                day
            );


        // Create YYYY-MM-DD

        const dateString =
            date.getFullYear() +
            "-" +
            String(
                date.getMonth() + 1
            ).padStart(2, "0") +
            "-" +
            String(
                date.getDate()
            ).padStart(2, "0");


        // Get progress

        const percent =
            getCalendarProgress(
                dateString
            );


        // Don't show days with 0% progress

        if (percent === 0) {
            continue;
        }


        // Get progress color

        const color =
            getProgressColor(
                percent
            );


        // Add calendar event

        events.push({

            title:
                percent + "%",

            start:
                dateString,

            backgroundColor:
                color,

            borderColor:
                color,

            textColor:
                "#111827",

            classNames:
                [
                    "habit-progress-event"
                ]

        });

    }


    return events;
}


// ==========================================
// Initialize Calendar
// ==========================================

function initializeCalendar() {

    const calendarEl =
        document.getElementById(
            "calendar"
        );


    if (!calendarEl) {
        return;
    }


    // Make sure FullCalendar loaded

    if (
        typeof FullCalendar ===
        "undefined"
    ) {

        console.warn(
            "FullCalendar is not loaded."
        );

        return;
    }


    // Destroy old calendar

    if (calendar) {
        calendar.destroy();
    }


    // Create calendar

    calendar =
        new FullCalendar.Calendar(

            calendarEl,

            {

                // Month view

                initialView:
                    "dayGridMonth",


                height:
                    "auto",


                // Load progress events

                events:
                    getCalendarEvents(),


                // ==================================
                // Calendar Header
                // ==================================

                headerToolbar: {

                    left:
                        "prev,next today",

                    center:
                        "title",

                    right:
                        ""

                },


                // ==================================
                // Click Date
                // ==================================

                dateClick:
                    function(info) {

                        showCalendarDay(
                            info.dateStr
                        );

                    },


                // ==================================
                // Click Progress
                // ==================================

                eventClick:
                    function(info) {

                        showCalendarDay(
                            info.event.startStr
                        );

                    }

            }

        );


    // Render calendar

    calendar.render();
}


// ==========================================
// Show Selected Calendar Day
// ==========================================

function showCalendarDay(dateString) {

    const data =
        getDateData(
            dateString
        );


    const percent =
        getCalendarProgress(
            dateString
        );


    const date =
        new Date(
            dateString +
            "T00:00:00"
        );


    const formattedDate =
        date.toLocaleDateString(
            "en-US",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );


    let message =
        formattedDate +
        "\n\n" +
        "Completion: " +
        percent +
        "%\n\n";


    // No habits

    if (
        typeof habits === "undefined" ||
        habits.length === 0
    ) {

        message +=
            "No habits created.";

    }


    // Show habits

    else {

        habits.forEach(
            habit => {

                if (
                    data.includes(habit)
                ) {

                    message +=
                        "✅ " +
                        habit +
                        "\n";

                }

                else {

                    message +=
                        "⬜ " +
                        habit +
                        "\n";

                }

            }
        );

    }


    // Show details

    alert(message);
}


// ==========================================
// Refresh Calendar
// ==========================================

function refreshCalendar() {

    // Calendar doesn't exist yet

    if (!calendar) {

        initializeCalendar();

        return;
    }


    // Remove old events

    calendar.removeAllEvents();


    // Add updated events

    calendar.addEventSource(
        getCalendarEvents()
    );
}