# 💰 Pocketify - Expense Tracker

Pocketify is a MERN Stack personal finance management application that helps users securely track their income and expenses.

> 🚧 **Project Status:** Backend Completed | Frontend Under Development

---

## ✨ Backend Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

### 💵 Income Management
- Add Income
- View All Income
- Update Income
- Delete Income
- Download Income Report (Excel)
- Income Overview

### 💸 Expense Management
- Add Expense
- View All Expenses
- Update Expense
- Delete Expense
- Download Expense Report (Excel)
- Expense Overview

### 📊 Dashboard
- Monthly Income Summary
- Monthly Expense Summary
- Recent Transactions
- Category-wise Expense Distribution

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Validator
- XLSX
- dotenv

---

## 📂 Project Structure

```
expense-tracker-pocketify
│
├── backend
│   ├── config
│   ├── controller
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
├── frontend (Under Development)
│
└── README.md
```

---

## 🚀 Getting Started

### Install Dependencies

```bash
cd backend
npm install
```

### Configure Environment Variables

Create a `.env` file inside the `backend` folder.

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run the Backend

```bash
npm start
```

Server runs at:

```
http://localhost:4000
```

---

## 📌 API Modules

- Authentication
- User Profile
- Income Management
- Expense Management
- Dashboard Overview
- Excel Export

---

## 🚧 Upcoming Features

- React Frontend
- Dashboard UI
- Charts & Analytics
- Responsive Design
- Dark Mode

---

## 👨‍💻 Author

**Ayush Tiwari**

B.Tech Computer Science (AI)

---

## 📄 License

This project is developed for learning and portfolio purposes.