# 💰 Finance Dashboard UI

A modern, interactive finance dashboard built using **React (Vite) and Tailwind CSS** to help users track, analyze, and understand their financial activity.

---

## 🌐 Live Demo

🔗 **[View Live Project](https://69d2b34a5db19d9112af3c21--regal-gumption-b4d9a2.netlify.app/)**

---

## 📸 Screenshots

### 🏠 Dashboard Overview

![Dashboard](./screenshots/dashboard.png)

### 📊 Charts & Analytics

![Charts](./screenshots/charts.png)

### 📄 Transactions Section

![Transactions](./screenshots/transactions.png)

### 💡 Insights Section

![Insights](./screenshots/insights.png)

### 🌙 Dark Mode

![Dark Mode](./screenshots/darkmode.png)

---

## 🚀 Overview

This project is a **frontend-focused finance dashboard** designed to present financial data in a clear, intuitive, and visually appealing way.

It simulates a real-world financial tracking system where users can:

* Monitor their financial health
* Analyze spending patterns
* Manage transactions efficiently
* Gain meaningful insights from their data

💡 The primary goal of this project is to demonstrate:

* Strong UI/UX design skills
* Component-based architecture
* Effective state management
* Data-driven decision making

---

## ✨ Features

### 📊 Dashboard Overview

* Summary cards:

  * Total Balance
  * Income
  * Expenses

* Interactive charts:

  * 📈 **Line Chart** → Income, Expense, and Balance trends
  * 🥧 **Pie Chart** → Expense breakdown by category

---

### 📄 Transactions Management

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income/Expense)

* Features:

  * 🔍 Search across all fields
  * 🔃 Sorting (Date, Category, Amount, Type)
  * ✏️ Edit transactions (Admin only)
  * 🗑 Delete transactions (Admin only)
  * 📤 Export data (CSV & JSON)

---

### 👤 Role-Based UI

* **Viewer**

  * Read-only access

* **Admin**

  * Full control (Add, Edit, Delete transactions)

This is implemented as a simulated role system on the frontend.

---

### 💡 Insights Section

Provides data-driven insights such as:

* Highest spending category
* Monthly expense comparison
* Net balance (income vs expense)
* Smart observations (saving vs overspending trends)

---

### 🌙 Dark Mode

* Toggle between light and dark themes
* Preference persisted using localStorage

---

### 💾 Data Persistence

* Transactions stored in **localStorage**
* Ensures data remains after refresh

---

### 🎬 Animations & UI Enhancements

* Smooth interactions using **Framer Motion**
* Responsive and clean UI with **Tailwind CSS**
* Interactive data visualization using **Recharts**

---

## 🧠 State Management

The application uses **React Context API** to manage global state:

* Transactions data
* User role
* Search & filters
* Theme (dark/light mode)

This keeps the architecture simple, scalable, and maintainable.

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **Animations:** Framer Motion
* **State Management:** Context API
* **Storage:** localStorage

---

## 📂 Project Structure

```
src/
 ├── components/
 │    ├── Header.jsx
 │    ├── SummaryCard.jsx
 │    ├── ChartSection.jsx
 │    ├── Transactions.jsx
 │    ├── Insights.jsx
 │    ├── AddTransaction.jsx
 │    └── RoleSwitcher.jsx
 │
 ├── context/
 │    └── AppContext.jsx
 │
 ├── data/
 │    └── mockData.js
 │
 ├── App.jsx
 └── main.jsx
```

---

## ⚙️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/Ritick-Roushan/finance-dashboard

# Navigate into the project
cd finance-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev
```

---

## 📱 Responsiveness

* Fully responsive layout
* Optimized for:

  * Desktop
  * Tablet
  * Mobile

---

## 🎯 Design Approach

* Focused on **clarity and usability**
* Clean and minimal UI
* Strong visual hierarchy
* Consistent spacing and typography

---

## 🔍 Key Highlights

* Clean component-based architecture
* Real-time UI updates using state
* Interactive and user-friendly charts
* Logical data-driven insights
* Role-based UI simulation
* Export functionality (CSV & JSON)

---

## 🚀 Future Improvements

* Pagination for large datasets
* Backend integration (API-based data)
* Advanced filtering & grouping
* Authentication system

---

## 📌 Conclusion

This project demonstrates the ability to:

* Build scalable frontend applications
* Design intuitive and user-friendly interfaces
* Handle and visualize data effectively
* Apply real-world product thinking

---

## 👨‍💻 Author

**Ritick Roushan**

---
