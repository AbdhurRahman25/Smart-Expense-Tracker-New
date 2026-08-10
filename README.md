# 💰 Smart Expense Tracker

A modern and responsive Expense Tracker built using React, TypeScript, Vite and Tailwind CSS.

This application helps users track their daily expenses, manage their budget, filter and sort transactions, and analyze spending through interactive charts and dashboard insights.

---

## 🚀 Live Demo

Coming soon...

---

## 📌 Features

### 💸 Expense Management
- Add new expenses
- Edit existing expenses
- Delete individual expenses
- Clear all expenses
- Expense categories:
  - Food
  - Travel
  - Bills
  - Shopping
  - Others
- Add expense amount, date and notes

### 🔍 Search & Filtering
- Search expenses by:
  - Category
  - Amount
  - Note
- Filter expenses by category
- Sort expenses by:
  - Latest First
  - Oldest First
  - Lowest Amount
  - Highest Amount

### 📊 Dashboard
Dashboard provides useful spending insights:

- Total Expenses
- Highest Expense
- Lowest Expense
- Average Expense
- Most Used Category
- Today's Expense
- This Month's Expense

### 📈 Expense Charts

Interactive charts are included to analyze spending:

- Expense by Category — Bar Chart
- Expense Distribution — Pie Chart

### 💰 Budget Tracker

- Set monthly budget
- Track total spending
- Calculate remaining budget
- Display budget usage

### 📋 Expense Details Page

A separate Expense Details page displays the currently filtered expenses.

The page keeps the same:

- Search filter
- Category filter
- Sort option

For example:

All Categories → Shows all expenses

Shopping → Shows only Shopping expenses

Food → Shows only Food expenses

### 📄 PDF / Print

The filtered Expense Details list can be printed or saved as a PDF.

Only the currently filtered expenses are included.

### 💾 Local Storage

Expenses and budget information are stored in the browser's Local Storage.

This allows the data to remain available even after refreshing the page.

### 🔔 Notifications

Toast notifications and confirmation alerts are used for important actions such as:

- Expense added
- Expense updated
- Expense deleted
- Expenses cleared

---

## 🛠️ Technologies Used

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Recharts
- React Hot Toast
- SweetAlert2
- Local Storage
- HTML / CSS

---

## 📂 Project Structure

```text
smart-expense-tracker-new/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── ExpenseForm.tsx
│   │   ├── ExpenseList.tsx
│   │   ├── SummaryCards.tsx
│   │   ├── FilterBar.tsx
│   │   ├── BudgetTracker.tsx
│   │   ├── BarChartBox.tsx
│   │   ├── PieChartBox.tsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── ExpensesPage.tsx
│   │
│   ├── types/
│   │   └── expense.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md

Installation:

1. Clone the repository
git clone https://github.com/AbdhurRahman25/Smart-Expense-Tracker-New.git

2. Open the project
cd Smart-Expense-Tracker-New

3. Install dependencies
npm install

4. Start the development server
npm run dev

BUILD FOR PRODUCTION

1. To create a production build
npm run build

2. The production files will be generated inside:
dist/

RESPONSIVE DESIGN
1. Desktop
2. Laptop
3. Mobile
4. Tablet
