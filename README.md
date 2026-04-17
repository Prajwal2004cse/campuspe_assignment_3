# 🚀 CampusPe Assignment 3 - Full Stack MERN App with MySQL

## 📌 Project Overview
This project is a full-stack web application built using React.js, Node.js, Express.js, and MySQL. It includes a complete authentication system along with a dashboard that supports full CRUD operations.

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login using JWT
- Password Hashing using bcrypt
- Forgot Password (Token generation)
- Reset Password using token

### 📊 Dashboard
- Add new items
- View all items
- Edit items
- Delete items
- Status tracking (Active / Pending / Completed)

### 📈 Statistics
- Total items count
- Active items
- Pending items
- Completed items

### 🎨 UI/UX
- Fully responsive design (Mobile + Tablet + Desktop)
- Modern UI using Tailwind CSS
- Glassmorphism design
- Toast notifications (react-hot-toast)
- Smooth animations and transitions
- Loading states

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- MySQL
- JWT (Authentication)
- bcrypt (Password hashing)

---

## 📂 Project Structure
CampusPe-Assignment-3/
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── db.js
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── App.js
│ │ └── index.js
│
└── README.md


---

## ⚙️ Setup Instructions

### 🔹 Backend Setup

```bash
cd backend
npm install
node server.js