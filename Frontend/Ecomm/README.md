# 🚀 React + Vite + Node.js Project Setup Guide

This project consists of two parts:

* **Frontend** (React + Vite)
* **Backend** (Node.js + Express + Sequelize)

---

## 📦 Installation

Clone the repository and install dependencies for both frontend and backend.

### 1️⃣ Install Frontend Dependencies

```bash
cd frontend/Ecomm
npm install
```

### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

---

## ▶️ Running the Project

### 🔹 Start Frontend (React + Vite)

```bash
cd frontend
npm run dev
```

* Runs the frontend on: `http://localhost:5173` (default Vite port)

---

### 🔹 Start Backend (Node.js)

```bash
cd backend
npm start
```

* Runs the backend server on: `http://localhost:3000` (or based on `.env`)

---

## ⚙️ Environment Variables

Create a `.env` file in the backend folder and add:

```env
DB_NAME=ecommerceapp
DB_USER=root
DB_HOST=localhost
DB_PASS=vipinkodalikuth@26
PORT=8080
JWT_SECRET="secretcode"

```

---

## 🧠 Notes

* Make sure your database is running before starting the backend
* Backend uses **Sequelize ORM**
* Do NOT use `force: true` in production (it deletes all data)
* Use `sequelize.sync()` or migrations instead

---

## 🛠️ Tech Stack

* Frontend: React + Vite + Tailwind CSS
* Backend: Node.js + Express
* Database: Sequelize (MySQL);

---

## 📌 Quick Start (Summary)

```bash
# install everything
npm install

# run frontend
npm run dev

# run backend
npm start
```

---

## 💡 Troubleshooting

* If port is already in use → change PORT in `.env`
* If DB connection fails → check credentials
* If modules missing → run `npm install` again

---

## ✨ Author

Vipin kodalikuth

---
