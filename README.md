

# 💰 Smart Expense Tracker

🔗 **Live Demo:** https://expense-tracker-dun-zeta-67.vercel.app
📂 **GitHub Repository:** https://github.com/sagana21/expense-tracker

---

## 📌 Problem Statement

Managing daily expenses is often difficult for students and young professionals. Many people struggle to track where their money is going, leading to overspending and poor financial habits.

This project solves that problem by providing a simple and intuitive platform to record, analyze, and gain insights into personal spending.

---

## 🎯 Objective

To build a real-world React application that helps users:

* Track daily expenses efficiently
* Analyze spending patterns
* Improve financial decision-making

---

## 👤 Target Users

* Students
* Young professionals
* Anyone who wants to manage personal finances

---

## 🚀 Features

* ➕ Add, edit, and delete expenses (CRUD)
* 📊 Category-wise expense tracking
* 💡 Smart Insights (spending analysis)
* 📈 Interactive dashboard with charts
* 🔍 Filter expenses by category
* 💾 Persistent storage using localStorage
* 🌙 Dark mode support

---

## 🧠 Smart Insights

The app provides intelligent insights such as:

* Highest spending category
* Average spending patterns
* Spending alerts for high usage

---

## ⚛️ React Concepts Used

* Functional Components
* useState & useEffect
* Conditional Rendering
* Lists & Keys
* Component Reusability
* React Router (navigation)

---

## 🔐 Backend Integration

This project is structured with Firebase integration for:

* Authentication (Login/Signup)
* Firestore database (CRUD operations)

Currently, the deployed version uses **localStorage as a fallback** for data persistence.

---

## 🛠 Tech Stack

* React (Vite)
* JavaScript
* Recharts (for data visualization)
* Firebase (structure)
* LocalStorage

---

## 📁 Project Structure

src/

* components/
* pages/
* services/
* firebase.js

---

## 📦 Installation & Setup

```bash
git clone https://github.com/sagana21/expense-tracker
cd expense-tracker
npm install
npm run dev
```

---

## 🌐 Deployment

The project is deployed using **Vercel** for fast and reliable hosting.

---



## 📌 Future Enhancements

* Full Firebase integration
* User authentication system
* Budget tracking and alerts
* Advanced analytics

---

## 🏁 Conclusion

This project demonstrates a complete frontend application with real-world usability, clean UI, and scalable architecture. It highlights the use of React concepts along with basic backend integration structure.

---
























# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
