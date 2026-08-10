// ==========================================
// Sidebar Navigation
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const sidebarItems =
        document.querySelectorAll(
            ".sidebar li[data-section]"
        );

    const sections = {

        dashboard: [
            ".top-cards",
            ".analytics",
            ".weekly-chart",
            ".goals-section"
        ],

        weekly: [
            ".week"
        ],

        habits: [
            ".habit-manager"
        ],

        streak: [
            ".calendar-section"
        ],

        achievements: [
            ".achievements-section"
        ]

    };


    // ==========================================
    // Hide Dashboard Sections
    // ==========================================

    function hideAllSections() {

        Object.values(sections)
            .flat()
            .forEach(selector => {

                const element =
                    document.querySelector(selector);

                if (element) {

                    element.style.display =
                        "none";

                }

            });

    }


    // ==========================================
    // Show Selected Section
    // ==========================================

    function showSection(name) {

        hideAllSections();

        const selected =
            sections[name];

        if (!selected) return;

        selected.forEach(selector => {

            const element =
                document.querySelector(selector);

            if (element) {

                element.style.display =
                    "";

            }

        });

    }


    // ==========================================
    // Open Settings Modal
    // ==========================================

    function openSettings() {

        const modal =
            document.getElementById(
                "habitModal"
            );

        if (modal) {

            modal.style.display =
                "block";

        }

    }


    // ==========================================
    // Sidebar Clicks
    // ==========================================

    sidebarItems.forEach(item => {

        item.addEventListener(
            "click",
            () => {

                sidebarItems.forEach(
                    other => {

                        other.classList.remove(
                            "active"
                        );

                    }
                );

                item.classList.add(
                    "active"
                );


                const section =
                    item.dataset.section;


                // Settings is a modal
                if (
                    section ===
                    "settings"
                ) {

                    openSettings();

                    return;

                }


                // Normal sections
                showSection(
                    section
                );

            }
        );

    });


    // ==========================================
    // Default Section
    // ==========================================

    showSection(
        "dashboard"
    );

});