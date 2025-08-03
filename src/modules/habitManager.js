import { loadData, saveData } from './localStorage.js';
import { getStreak, getCompletionPercentageForWeek } from './dateUtils.js';

const HABITS_KEY = 'habitTrackerData';

let habits = loadData(HABITS_KEY) || [];

function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function getHabits() {
    // Recalculate streaks and progress each time habits are fetched
    return habits.map(habit => ({
        ...habit,
        streak: getStreak(habit),
        weeklyProgress: getCompletionPercentageForWeek(habit)
    }));
}

export function addHabit(name) {
    const newHabit = {
        id: generateUniqueId(),
        name: name,
        completedDates: {}, // { 'YYYY-MM-DD': true/false }
        createdAt: new Date().toISOString(),
    };
    habits.push(newHabit);
    saveData(HABITS_KEY, habits);
}

export function updateHabit(id, newName) {
    const habitIndex = habits.findIndex(h => h.id === id);
    if (habitIndex > -1) {
        habits[habitIndex].name = newName;
        saveData(HABITS_KEY, habits);
    }
}

export function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveData(HABITS_KEY, habits);
}

export function toggleHabitCompletion(habitId, date, isCompleted) {
    const dateString = date.toISOString().split('T')[0]; // YYYY-MM-DD
    const habit = habits.find(h => h.id === habitId);

    if (habit) {
        if (isCompleted) {
            habit.completedDates[dateString] = true;
        } else {
            delete habit.completedDates[dateString];
        }
        saveData(HABITS_KEY, habits);
    }
}

export function isHabitCompletedOnDate(habitId, date) {
    const dateString = date.toISOString().split('T')[0];
    const habit = habits.find(h => h.id === habitId);
    return habit && habit.completedDates[dateString];
}
