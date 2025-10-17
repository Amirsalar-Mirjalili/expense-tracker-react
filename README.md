# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# 💰 React Expense Tracker Application

This project is a clean, functional, and responsive expense tracking application built using **ReactJS** to demonstrate proficiency in modern frontend development and core React principles.

## 🔗 Live Demo

https://expense-tracker-react-delta-ten.vercel.app/

## ✨ Key Features

* **Core React Hooks:** Demonstrates strong command over the main React Hook, `useState`, for managing application-wide data and component state.
* **Component Architecture:** Clean separation of concerns into dedicated components (`NewExpense`, `ExpenseForm`, `ExpenseItem`) for high maintainability and reusability.
* **State Lifting (Data Flow):** Successfully handles data communication from child components (`ExpenseForm`) up to the parent component (`App.jsx`) to update the global list of expenses.
* **Controlled Forms:** Implements two-way binding on form inputs for reliable data collection and automatic form reset after submission.
* **Data Mapping:** Dynamically renders the list of expenses using array mapping (`.map()`).

## 🛠️ Tech Stack & Tools

* **React JS:** Frontend Library.
* **Vite:** Extremely fast build tool for modern development.
* **JavaScript (ES6+):** Core language.
* **CSS 3:** For styling and basic responsive design.
* **Git & GitHub:** Version control.

## 🚀 Getting Started

Follow these steps to run the project on your local machine:

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/Amirsalar-Mirjalili/expense-tracker-react.git](https://github.com/Amirsalar-Mirjalili/expense-tracker-react.git)
    cd expense-tracker-react
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    The application will be accessible at `http://localhost:5173/` (or a similar port).
