// ==========================================
// Theme (Dark Mode)
// ==========================================

const themeButton = document.getElementById("themeToggle");

if (themeButton) {

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        themeButton.textContent = "☀️ Light Mode";
    }

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            themeButton.textContent = "☀️ Light Mode";

        } else {

            localStorage.setItem("theme", "light");

            themeButton.textContent = "🌙 Dark Mode";

        }

    });

}