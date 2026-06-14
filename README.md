<div align="center">

# 💰 Expense Tracker

### A modern, real-time expense tracking app built with React.js

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[🔴 Live Demo](https://ashwinkasera05.github.io/expense-tracker) &nbsp;·&nbsp; [📁 Repository](https://github.com/ashwinkasera05/expense-tracker) &nbsp;·&nbsp; [🐛 Report Bug](https://github.com/ashwinkasera05/expense-tracker/issues)

</div>

---

## 📸 Preview

> Dark-themed, responsive UI with real-time balance updates

---

## ✨ Features

- 💵 **Add Income & Expenses** — with description, amount, and category
- ⚡ **Real-time Balance** — instantly updates on every transaction
- 🎨 **Color-coded UI** — green for income, red for expense
- 🗂️ **Smart Categories** — 8+ categories including Food, Rent, Transport, Bills, Health, Entertainment
- 🗑️ **Delete Transactions** — remove any entry instantly
- 💾 **Data Persistence** — localStorage keeps your data safe on page refresh
- 📱 **Fully Responsive** — works perfectly on mobile, tablet, and desktop
- 🌙 **Dark Theme** — easy on the eyes, built with CSS custom properties

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| **React.js 18** | UI framework, component architecture |
| **JavaScript ES6+** | Logic, state, localStorage integration |
| **CSS3** | Custom properties, responsive layout, dark theme |
| **React Hooks** | useState, useEffect for state management |
| **localStorage API** | Client-side data persistence |

---

## 📁 Project Structure
expense-tracker/

└── src/

├── App.js                    # Root component, state management

├── App.css                   # Global styles, CSS variables

└── components/

├── Balance.js            # Total balance display

├── Summary.js            # Income vs expense summary cards

├── TransactionForm.js    # Add transaction form

└── TransactionList.js    # Transaction history list

---

## ⚙️ Installation & Setup

```bash
# Step 1 — Clone the repository
git clone https://github.com/ashwinkasera05/expense-tracker.git

# Step 2 — Navigate to project folder
cd expense-tracker

# Step 3 — Install dependencies
npm install

# Step 4 — Start development server
npm start
```

App will run at **http://localhost:3000**

---

## 🚀 How to Use

**1. Add Income**
- Click the **Income** button
- Enter description, amount, and select category
- Click **Add Income** — balance updates instantly ✅

**2. Add Expense**
- Click the **Expense** button
- Enter description, amount, and select category
- Click **Add Expense** — deducted from balance instantly ✅

**3. Delete Transaction**
- Click the **✕** button on any transaction to remove it ✅

> 💡 All data is saved in localStorage — refreshing the page won't erase your data!

---

## 🧠 Key Concepts Used

```javascript
// Real-time balance calculation
const income = transactions
  .filter((t) => t.type === 'income')
  .reduce((sum, t) => sum + t.amount, 0);

const expense = transactions
  .filter((t) => t.type === 'expense')
  .reduce((sum, t) => sum + t.amount, 0);

const balance = income - expense;

// localStorage persistence
useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}, [transactions]);
```

---

## 📦 Components Overview

| Component | Responsibility |
|-----------|---------------|
| `App.js` | Global state, income/expense/balance calculation |
| `Balance.js` | Displays total balance with color (green/red) |
| `Summary.js` | Side-by-side income and expense summary |
| `TransactionForm.js` | Form with type toggle, validation, categories |
| `TransactionList.js` | Renders all transactions with delete option |

---

## 🔮 Future Improvements

- [ ] Monthly filter — view transactions by month
- [ ] Charts — pie/bar chart for spending breakdown
- [ ] Export to CSV — download transaction history
- [ ] Budget limit — set spending alerts per category
- [ ] Multiple currencies support

---

## 👨‍💻 Author

**Ashwin Kasera**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ashwinkasera05)

---

<div align="center">

⭐ **If you found this project helpful, please give it a star!** ⭐

Made with ❤️ by Ashwin Kasera

</div>
