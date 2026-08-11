// ==========================================
// Toast Notification
// ==========================================

function showToast(
    title,
    message = ""
) {

    const container =
        document.getElementById(
            "toastContainer"
        );

    if (!container) return;

    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        "toast";

    toast.innerHTML = `

        <div class="toast-title">
            ${title}
        </div>

        ${
            message
                ? `
                    <div class="toast-message">
                        ${message}
                    </div>
                `
                : ""
        }

    `;

    container.appendChild(
        toast
    );

    requestAnimationFrame(
        () =>
            toast.classList.add(
                "show"
            )
    );

    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

        setTimeout(
            () =>
                toast.remove(),
            300
        );

    }, 3200);

}


// ==========================================
// Browser Notification
// ==========================================

function showNotification(
    title,
    body
) {

    if (
        "Notification" in window &&
        Notification.permission ===
        "granted"
    ) {

        new Notification(
            title,
            {
                body: body,
                icon:
                    "assets/icon.png"
            }
        );

    }

}
// ==========================================
// ENABLE NOTIFICATIONS
// ==========================================

function enableNotifications() {

    // Check browser support
    if (!("Notification" in window)) {

        alert(
            "Your browser does not support notifications."
        );

        return;
    }


    // Ask the browser for permission
    Notification.requestPermission()
        .then(function (permission) {

            if (permission === "granted") {

                const button =
                    document.getElementById("notifyBtn");

                if (button) {

                    button.textContent =
                        "🔔 Notifications Enabled";

                }


                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "🔔 Notifications Enabled",
                        "King's Mindset can now send notifications."
                    );

                }


                // Test notification
                new Notification(
                    "👑 King's Mindset",
                    {
                        body:
                            "Notifications are working!"
                    }
                );

            }

            else if (permission === "denied") {

                if (
                    typeof showToast ===
                    "function"
                ) {

                    showToast(
                        "🔕 Notifications Blocked",
                        "Allow notifications in your browser settings."
                    );

                }

            }

        });

}