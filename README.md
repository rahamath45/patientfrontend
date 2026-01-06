frontend/
├── public/
│
├── src/
│ ├── api/
│ │ └── axios.js
│ │
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── PatientForm.jsx
│ │ ├── PatientList.jsx
│ │ └── VitalsForm.jsx
│ │
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ └── Dashboard.jsx
│ │
│ ├── App.jsx
│ ├── main.jsx
│ ├── index.css
│ └── App.css
│
├── package.json
├── vite.config.js
└── README.md


---

---

# 📁 Frontend – `README.md`

```md
# 🏥 Patient Health System – Frontend

This is the frontend application for the **Patient Health System**, built with React and Tailwind CSS.  
It provides authentication, patient registration, and vitals management UI.

---

## 🚀 Tech Stack

- **React (Vite)**
- **React Router DOM**
- **Axios**
- **Tailwind CSS v4**
- **JWT Authentication**

---

## 📂 Folder Structure



## ⚙️ Setup Instructions

### 1️⃣ Navigate to frontend
```bash
cd frontend

2️⃣ Install dependencies
npm install

3️⃣ Start the development server
npm run dev


Frontend will run on:

http://localhost:5173

🔐 Authentication Flow

User logs in / registers

JWT token stored in localStorage

Protected routes handled via React Router

Auto redirect based on auth state

🎨 UI & Styling

Tailwind CSS v4

Reusable utility classes using @apply

Card-based layout (real-world dashboard style)

Responsive grid layout

📌 Key Features

Login & Registration

Protected Dashboard

Add / View Patients

Add Health Vitals

Auth-aware Navbar

Logout functionality

🧠 Assumptions Made

Backend runs on http://localhost:5000

JWT stored in localStorage

Single user role

Minimal form validation (frontend)

✅ Future Enhancements

Toast notifications

Charts for vitals (Recharts)

Dark mode

Role-based dashboards