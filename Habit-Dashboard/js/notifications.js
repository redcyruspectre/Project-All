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