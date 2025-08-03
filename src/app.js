import { getHabits, addHabit, updateHabit, deleteHabit, toggleHabitCompletion } from './modules/habitManager.js';
import { renderHabitsList, renderCalendar, renderDailyHabitChecklist, showNoHabitsMessage, showNoDailyHabitsMessage } from './ui/habitUI.js';
import { initDarkMode } from './ui/darkMode.js';
import { showToast } from './modules/toast.js';
import { getMotivationalQuote } from './modules/quotes.js';
import { generateConfetti } from './modules/confetti.js';

let currentMonth = new Date();
let selectedDate = new Date();

export function initApp() {
    initDarkMode();
    loadMotivationalQuote();
    setupEventListeners();
    renderAll();
}

function setupEventListeners() {
    // Add Habit Form
    const addHabitForm = document.getElementById('add-habit-form');
    addHabitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('habit-name-input');
        const name = input.value.trim();
        if (name) {
            addHabit(name);
            input.value = '';
            renderAll();
            showToast('Habit added!', 'success');
        } else {
            showToast('Habit name cannot be empty.', 'error');
        }
    });

    // Calendar Navigation
    document.getElementById('prev-month').addEventListener('click', () => {
        currentMonth.setMonth(currentMonth.getMonth() - 1);
        renderCalendarAndDailyHabits();
    });
    document.getElementById('next-month').addEventListener('click', () => {
        currentMonth.setMonth(currentMonth.getMonth() + 1);
        renderCalendarAndDailyHabits();
    });

    // Delegate habit actions (edit, delete, check)
    document.getElementById('habits-list').addEventListener('click', (e) => {
        const target = e.target;
        const habitId = target.closest('.habit-item')?.dataset.id;

        if (!habitId) return;

        if (target.classList.contains('edit-habit-btn')) {
            const newName = prompt('Edit habit name:', getHabits().find(h => h.id === habitId)?.name);
            if (newName !== null && newName.trim() !== '') {
                updateHabit(habitId, newName.trim());
                renderAll();
                showToast('Habit updated!', 'success');
            } else if (newName !== null) {
                showToast('Habit name cannot be empty.', 'error');
            }
        } else if (target.classList.contains('delete-habit-btn')) {
            if (confirm('Are you sure you want to delete this habit?')) {
                deleteHabit(habitId);
                renderAll();
                showToast('Habit deleted!', 'warning');
            }
        }
    });

    // Delegate daily habit checklist actions
    document.getElementById('daily-habit-checklist').addEventListener('change', (e) => {
        if (e.target.type === 'checkbox' && e.target.classList.contains('daily-habit-checkbox')) {
            const habitId = e.target.dataset.id;
            const isCompleted = e.target.checked;
            toggleHabitCompletion(habitId, selectedDate, isCompleted);
            renderAll(); // Re-render everything to update streaks/progress

            // Check for streak achievement
            const habit = getHabits().find(h => h.id === habitId);
            if (habit && habit.streak >= 5 && isCompleted) {
                generateConfetti();
                showToast(`🎉 Streak of ${habit.streak} days for "${habit.name}"!`, 'success');
            } else {
                showToast(isCompleted ? 'Habit completed!' : 'Habit unchecked.', 'info');
            }
        }
    });

    // Delegate calendar day selection
    document.getElementById('calendar-grid').addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('calendar-day') && !target.classList.contains('empty-day')) {
            const day = parseInt(target.dataset.day);
            selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            renderCalendarAndDailyHabits();
        }
    });
}

function renderAll() {
    const habits = getHabits();
    renderHabitsList(habits);
    renderCalendarAndDailyHabits();
    showNoHabitsMessage(habits.length === 0);
}

function renderCalendarAndDailyHabits() {
    const habits = getHabits();
    renderCalendar(currentMonth, selectedDate, habits);
    renderDailyHabitChecklist(selectedDate, habits);
    showNoDailyHabitsMessage(habits.length === 0);
}

function loadMotivationalQuote() {
    const quoteElement = document.getElementById('daily-quote');
    quoteElement.textContent = getMotivationalQuote();
}
