// ==========================================
// Utilities
// ==========================================

function getTodayKey() {
    return new Date()
        .toISOString()
        .split("T")[0];
}

function getYesterdayKey() {
    const date = new Date();

    date.setDate(
        date.getDate() - 1
    );

    return date
        .toISOString()
        .split("T")[0];
}