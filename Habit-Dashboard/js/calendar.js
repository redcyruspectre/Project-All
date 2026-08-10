// ==========================================
// Habit Dashboard - Calendar
// ==========================================

let calendar = null;


// ==========================================
// Get Progress For A Date
// ==========================================

function getCalendarProgress(dateString) {

    const data =
        getDateData(dateString);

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

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        today.getMonth();

    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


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


        const percent =
            getCalendarProgress(
                dateString
            );


        // Don't show empty future days
        if (
            date > today &&
            percent === 0
        ) {

            continue;

        }


        const color =
            getProgressColor(
                percent
            );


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
                "#111827"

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


    if (
        typeof FullCalendar ===
        "undefined"
    ) {

        console.warn(
            "FullCalendar is not loaded."
        );

        return;

    }


    if (calendar) {

        calendar.destroy();

    }


    calendar =
        new FullCalendar.Calendar(

            calendarEl,

            {

                initialView:
                    "dayGridMonth",


                height:
                    "auto",


                events:
                    getCalendarEvents(),


                headerToolbar: {

                    left:
                        "prev,next today",

                    center:
                        "title",

                    right:
                        "dayGridMonth"

                },


                dateClick:
                    function(info) {

                        showCalendarDay(
                            info.dateStr
                        );

                    },


                eventClick:
                    function(info) {

                        showCalendarDay(
                            info.event.startStr
                        );

                    }

            }

        );


    calendar.render();

}

// ==========================================
// Show Selected Calendar Day
// ==========================================

function showCalendarDay(dateString) {

    const data =
        getDateData(dateString);

    const percent =
        getCalendarProgress(dateString);

    const date =
        new Date(
            dateString + "T00:00:00"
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

    if (habits.length === 0) {

        message +=
            "No habits created.";

    } else {

        habits.forEach(habit => {

            if (data.includes(habit)) {

                message +=
                    "✅ " +
                    habit +
                    "\n";

            } else {

                message +=
                    "⬜ " +
                    habit +
                    "\n";

            }

        });

    }

    // Show the detailed information
    alert(message);

}
// ==========================================
// Refresh Calendar
// ==========================================

function refreshCalendar() {

    if (!calendar) {

        initializeCalendar();

        return;

    }


    calendar.removeAllEvents();

    calendar.addEventSource(
        getCalendarEvents()
    );

}