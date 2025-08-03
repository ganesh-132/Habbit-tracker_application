const DARK_MODE_KEY = 'darkModeEnabled';

export function initDarkMode() {
    const toggleButton = document.getElementById('dark-mode-toggle');
    const sunIcon = document.getElementById('sun-icon'); // 🌞 for Dark Mode
    const moonIcon = document.getElementById('moon-icon'); // 🌙 for Light Mode

    const applyTheme = (isDark) => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            if (moonIcon) moonIcon.classList.add('hidden'); // Hide moon (light)
            if (sunIcon) sunIcon.classList.remove('hidden'); // Show sun (dark)
        } else {
            document.documentElement.classList.remove('dark');
            if (moonIcon) moonIcon.classList.remove('hidden'); // Show moon (light)
            if (sunIcon) sunIcon.classList.add('hidden'); // Hide sun (dark)
        }
    };

    // Apply theme on initial load
    const isDarkModeEnabled = localStorage.getItem(DARK_MODE_KEY) === 'true';
    applyTheme(isDarkModeEnabled);

    // Add event listener for toggle button
    toggleButton.addEventListener('click', () => {
        const newMode = !document.documentElement.classList.contains('dark');
        applyTheme(newMode);
        localStorage.setItem(DARK_MODE_KEY, newMode);
    });
}
