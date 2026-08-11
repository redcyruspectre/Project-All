// ==========================================
// Weekly Progress Chart
// ==========================================

let weeklyChart = null;

function updateWeeklyChart() {

    const canvas = document.getElementById("weeklyChart");

    if (!canvas) return;

    const labels = [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
    ];

    const days = [
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday",
        "sunday"
    ];

    const data = days.map(day => {

        const checked = getDayData(day).length;

        if (habits.length === 0) return 0;

        return Math.round(
            checked / habits.length * 100
        );

    });

    if (weeklyChart) {
        weeklyChart.destroy();
    }

    weeklyChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label: "Completion %",

                data: data,

                borderWidth: 2,

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                y: {

                    beginAtZero: true,

                    max: 100

                }

            }

        }

    });

}
