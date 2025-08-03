export function formatDate(date) {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
}

export function isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
}

export function getStreak(habit) {
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    // Check if today is completed
    if (habit.completedDates[formatDate(currentDate)]) {
        streak = 1;
    } else {
        // If today is not completed, check yesterday
        const yesterday = new Date(currentDate);
        yesterday.setDate(currentDate.getDate() - 1);
        if (!habit.completedDates[formatDate(yesterday)]) {
            return 0; // No streak if yesterday wasn't completed and today isn't
        }
    }

    // Continue checking backwards from yesterday
    let prevDate = new Date(currentDate);
    prevDate.setDate(currentDate.getDate() - 1);

    while (habit.completedDates[formatDate(prevDate)]) {
        streak++;
        prevDate.setDate(prevDate.getDate() - 1);
    }

    return streak;
}

export function getCompletionPercentageForWeek(habit) {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Go to Sunday of the current week
    startOfWeek.setHours(0, 0, 0, 0);

    let completedCount = 0;
    const totalDays = 7;

    for (let i = 0; i < totalDays; i++) {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        if (habit.completedDates[formatDate(day)]) {
            completedCount++;
        }
    }

    return totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;
}

export function getDaysOfWeek(date) {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay()); // Go to Sunday of the current week
    startOfWeek.setHours(0, 0, 0, 0);

    const days = [];
    for (let i = 0; i < 7; i++) {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        days.push(day);
    }
    return days;
}
