<img width="1832" height="932" alt="image" src="https://github.com/user-attachments/assets/04c478f1-cdf4-44b2-a4fc-1f9760989e52" />
# HabitFlow - Your Daily Habit Tracker

HabitFlow is a modern, responsive web application designed to help you track your daily habits with ease. Built with HTML, Tailwind CSS, and Vanilla JavaScript, it offers a clean interface, persistent data storage, and delightful interactions.

## ✨ Features

*   **Intuitive Habit Management**: Easily add, edit, and delete your daily habits.
*   **Daily Tracking**: Mark habits as completed for specific days using an interactive calendar.
*   **Streak Tracking**: Monitor your consistency with a visual streak counter for each habit.
*   **Weekly Progress**: See your weekly completion percentage at a glance with a progress bar.
*   **Visual Weekly Overview**: Each habit card displays a visual representation of your completion for the current week (Sun-Sat).
*   **Dark Mode**: Toggle between light and dark themes for a comfortable viewing experience.
*   **Motivational Quotes**: Get inspired daily with a dynamic motivational quote banner.
*   **Toast Notifications**: Receive subtle feedback for actions like adding, updating, or deleting habits.
*   **Confetti Celebrations**: Celebrate your achievements with a burst of confetti for significant streaks!
*   **Data Persistence**: All your habits and completion data are saved locally in your browser using `localStorage`.
*   **Responsive Design**: Enjoy a seamless experience on both desktop and mobile devices.

## 🚀 Live Demo

[Link to live demo will be provided here once deployed]

## 🛠️ Setup and Installation

To run HabitFlow locally, follow these steps:

1.  **Clone the repository (or download the project files):**
    ```bash
    # If you have git (not available in WebContainer, but for local setup)
    git clone <repository-url>
    cd habitflow
    ```
    *(Note: In the WebContainer environment, files are provided directly.)*

2.  **Install dependencies:**
    HabitFlow uses `npm` for managing development dependencies (primarily Tailwind CSS and Vite).
    ```bash
    npm install
    ```

3.  **Start the development server:**
    Vite will serve the application locally.
    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Once the server starts, it will provide a local URL (e.g., `http://localhost:5173`). Open this URL in your web browser to access the HabitFlow application.

## 📂 Project Structure

The project is organized into a modular structure for better maintainability and readability:

```
.
├── index.html              # Main application UI structure
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration for Tailwind
├── README.md               # Project description and setup instructions
├── tailwind.config.js      # Tailwind CSS configuration
├── vite.config.js          # Vite development server configuration
└── src/
    ├── app.js              # Main application logic and event listeners
    ├── main.js             # Entry point for the Vite application
    ├── style.css           # Base styles and Tailwind directives
    └── modules/
        ├── confetti.js     # Confetti animation logic
        ├── dateUtils.js    # Utility functions for date calculations (streaks, weekly progress)
        ├── habitManager.js # Core logic for managing habits (CRUD, completion)
        ├── localStorage.js # Utility for interacting with browser's localStorage
        ├── quotes.js       # Motivational quotes data
        └── toast.js        # Toast notification display logic
    └── ui/
        ├── darkMode.js     # Dark mode toggle functionality
        └── habitUI.js      # Functions for rendering UI elements (habit list, calendar, daily checklist)
```

## 🎨 Design Principles

HabitFlow adheres to a modern, minimalist design philosophy with a focus on user experience:

*   **Color Palette**: A deep dark background (`#171717`) is complemented by `surface` elements (`#262626`) and vibrant `primary` (`#9E7FFF`), `secondary` (`#38bdf8`), and `accent` (`#f472b6`) colors.
*   **Typography**: Utilizes a clean sans-serif font for readability and a modern feel.
*   **Responsiveness**: Designed to look great and function flawlessly across various screen sizes, from mobile phones to large desktops.
*   **Animations**: Subtle animations and transitions enhance the user experience without being distracting.

## 🤝 Contributing

Feel free to fork this repository and contribute! Any improvements, bug fixes, or new features are welcome.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
