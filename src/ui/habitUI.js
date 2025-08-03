import { isHabitCompletedOnDate } from '../modules/habitManager.js';
import { formatDate, isSameDay, getDaysOfWeek } from '../modules/dateUtils.js';

const habitsList = document.getElementById('habits-list');
const calendarGrid = document.getElementById('calendar-grid');
const currentMonthYearDisplay = document.getElementById('current-month-year');
const selectedDateDisplay = document.getElementById('selected-date-display');
const dailyHabitChecklist = document.getElementById('daily-habit-checklist');
const noHabitsMessage = document.getElementById('no-habits-message');
const noDailyHabitsMessage = document.getElementById('no-daily-habits-message');

export function renderHabitsList(habits) {
    habitsList.innerHTML = '';
    if (habits.length === 0) {
        showNoHabitsMessage(true);
        return;
    }
    showNoHabitsMessage(false);

    const today = new Date();
    const daysOfWeek = getDaysOfWeek(today); // Get days for the current week

    habits.forEach(habit => {
        const habitItem = document.createElement('div');
        habitItem.className = `
            habit-item bg-background p-4 rounded-lg shadow-md border border-border
            flex flex-col sm:flex-row items-start sm:items-center justify-between
            transition-all duration-300 hover:shadow-lg hover:border-primary
            animate-fadeInUp
        `;
        habitItem.dataset.id = habit.id;

        // Generate weekly completion indicators
        const weeklyIndicatorsHtml = daysOfWeek.map(dayDate => {
            const isCompleted = isHabitCompletedOnDate(habit.id, dayDate);
            const dayLabel = dayDate.toLocaleDateString('en-US', { weekday: 'short' });
            const isToday = isSameDay(dayDate, today);
            return `
                <div class="flex flex-col items-center text-xs">
                    <span class="text-textSecondary ${isToday ? 'font-bold text-primary' : ''}">${dayLabel}</span>
                    <div class="w-4 h-4 rounded-full border-2 ${isCompleted ? 'bg-success border-success' : 'border-border'}
                                flex items-center justify-center mt-1 transition-colors duration-200">
                        ${isCompleted ? '<svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>' : ''}
                    </div>
                </div>
            `;
        }).join('');


        habitItem.innerHTML = `
            <div class="flex-grow mb-3 sm:mb-0">
                <h3 class="text-xl font-semibold text-text mb-1">${habit.name}</h3>
                <p class="text-sm text-textSecondary">Streak: <span class="font-bold text-primary">${habit.streak} days</span></p>
                <div class="w-full bg-gray-700 rounded-full h-2.5 mt-2">
                    <div class="bg-accent h-2.5 rounded-full transition-all duration-500 ease-out" style="width: ${habit.weeklyProgress}%"></div>
                </div>
                <p class="text-xs text-textSecondary mt-1">${habit.weeklyProgress}% this week</p>

                <!-- Weekly Completion Indicators -->
                <div class="flex justify-around mt-4 p-2 bg-background rounded-md border border-border">
                    ${weeklyIndicatorsHtml}
                </div>
            </div>
            <div class="flex space-x-2">
                <button class="edit-habit-btn p-2 rounded-full bg-surface hover:bg-primary transition-all duration-300 text-textSecondary hover:text-white focus:outline-none focus:ring-2 focus:ring-primary">
                    <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                </button>
                <button class="delete-habit-btn p-2 rounded-full bg-surface hover:bg-error transition-all duration-300 text-textSecondary hover:text-white focus:outline-none focus:ring-2 focus:ring-error">
                    <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        `;
        habitsList.appendChild(habitItem);
    });
}

export function renderCalendar(monthDate, selectedDate, habits) {
    calendarGrid.innerHTML = `
        <div class="font-bold text-primary">Sun</div>
        <div class="font-bold text-primary">Mon</div>
        <div class="font-bold text-primary">Tue</div>
        <div class="font-bold text-primary">Wed</div>
        <div class="font-bold text-primary">Thu</div>
        <div class="font-bold text-primary">Fri</div>
        <div class="font-bold text-primary">Sat</div>
    `; // Re-add day names

    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 for Sunday

    currentMonthYearDisplay.textContent = monthDate.toLocaleString('default', { month: 'long', year: 'numeric' });

    // Add empty days for the start of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'empty-day p-2';
        calendarGrid.appendChild(emptyDay);
    }

    // Add actual days
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dayElement = document.createElement('div');
        dayElement.className = `
            calendar-day p-2 rounded-lg cursor-pointer transition-all duration-200
            flex flex-col items-center justify-center relative overflow-hidden
            hover:bg-primary hover:text-white
            ${isSameDay(date, new Date()) ? 'border-2 border-accent font-bold' : 'bg-background'}
            ${isSameDay(date, selectedDate) ? 'bg-primary text-white shadow-glow' : 'text-textSecondary'}
        `;
        dayElement.dataset.day = day;

        // Add completion indicators
        const completedHabitsCount = habits.filter(habit => isHabitCompletedOnDate(habit.id, date)).length;
        const totalHabitsCount = habits.length;

        if (totalHabitsCount > 0 && completedHabitsCount > 0) {
            const completionPercentage = (completedHabitsCount / totalHabitsCount) * 100;
            let indicatorColor = 'bg-error'; // Red for low completion
            if (completionPercentage >= 50) indicatorColor = 'bg-warning'; // Yellow for medium
            if (completionPercentage === 100) indicatorColor = 'bg-success'; // Green for full

            const indicator = document.createElement('div');
            indicator.className = `absolute bottom-0 left-0 w-full h-1 ${indicatorColor} rounded-b-lg`;
            dayElement.appendChild(indicator);
        }


        dayElement.innerHTML += `<span class="relative z-10">${day}</span>`;
        calendarGrid.appendChild(dayElement);
    }
}

export function renderDailyHabitChecklist(date, habits) {
    dailyHabitChecklist.innerHTML = '';
    selectedDateDisplay.textContent = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    if (habits.length === 0) {
        showNoDailyHabitsMessage(true);
        return;
    }
    showNoDailyHabitsMessage(false);

    habits.forEach(habit => {
        const isCompleted = isHabitCompletedOnDate(habit.id, date);
        const checkboxId = `habit-${habit.id}-${formatDate(date)}`;

        const checkboxItem = document.createElement('div');
        checkboxItem.className = `
            flex items-center p-3 rounded-lg bg-surface border border-border
            transition-all duration-200 hover:bg-background
        `;
        checkboxItem.innerHTML = `
            <input type="checkbox" id="${checkboxId}" data-id="${habit.id}" class="daily-habit-checkbox
                w-5 h-5 text-primary bg-background border-border rounded
                focus:ring-primary focus:ring-offset-background
                cursor-pointer transition-colors duration-200
            " ${isCompleted ? 'checked' : ''}>
            <label for="${checkboxId}" class="ml-3 text-text text-lg flex-grow cursor-pointer">${habit.name}</label>
        `;
        dailyHabitChecklist.appendChild(checkboxItem);
    });
}

export function showNoHabitsMessage(show) {
    if (noHabitsMessage) {
        noHabitsMessage.classList.toggle('hidden', !show);
    }
}

export function showNoDailyHabitsMessage(show) {
    if (noDailyHabitsMessage) {
        noDailyHabitsMessage.classList.toggle('hidden', !show);
    }
}
