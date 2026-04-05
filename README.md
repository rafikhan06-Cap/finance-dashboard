# Finance Dashboard

This is a finance dashboard application built using React and Redux.  
The project focuses on managing transactions, visualizing data, and understanding state management in a real-world scenario.

---

## Features

- Dashboard showing total balance, income, and expenses
- Line chart to track balance over time
- Transactions page with:
  - Add transaction (admin only)
  - Delete transaction (admin only)
  - Search functionality
  - Filter by type (income/expense)
  - Sorting by date
- Insights page for basic analytics:
  - Highest spending category
  - Monthly comparison
  - Total transactions
- Dark mode support
- Responsive layout

---

## Tech Stack

- React
- Redux Toolkit
- Recharts
- CSS

---

## Project Structure

src/
  components/
  pages/
    Dashboard.jsx
    Transactions.jsx
    Insights.jsx
  features/
    transactions/
    ui/
  data/
  App.jsx
  main.jsx

---

## How to Run

1. Install dependencies

   npm install

2. Start development server

   npm run dev

---

## Key Concepts

- Global state management using Redux
- Derived data using filter, map, and reduce
- Controlled components for form handling
- Data visualization using charts
- Component-based architecture

---

## Notes

- Role-based functionality is implemented (user/admin)
- Admin can add and delete transactions
- Data is currently mocked (no backend)

---

## Author

Your Name