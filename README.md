# Expense Tracker Pro

## 1. Project Description

Expense Tracker Pro is a full-stack single-page web application for managing personal expenses and monthly budgets. It solves the problem of scattered personal spending records by allowing users to record, search, update and delete expense items, while also comparing spending against category budgets. The application also includes an admin dashboard for managing user accounts and reviewing user activity logs.

This project is designed for Assignment 2 and demonstrates a modern frontend library, a backend API, a database, authentication, authorization, CRUD operations and a streamlined browser-based interface.

## 2. Main Features

### User features
- Register a new account.
- Login with hashed password authentication and JWT.
- Create, read, update and delete expense items.
- Live search expense items by title, category, amount or date.
- Create, read, update and delete budget records.
- View dashboard summary: total expenses, number of expenses, monthly budget and remaining budget.
- Logout securely.

### Admin features
- View all user accounts.
- Update user roles and account status.
- Delete user accounts.
- View user activity logs including login, logout and CRUD operations.
- Delete activity logs when needed.

## 3. Conceptual Entities and CRUD Coverage

| Entity | Purpose | CRUD coverage |
|---|---|---|
| User | Authentication and account management | Create through registration, read/update/delete through admin panel |
| ExpenseItem | User expense records | Full CRUD by authenticated users |
| Budget | Monthly category budgets | Full CRUD by authenticated users |
| UserActivity | Audit trail for login/logout and CRUD actions | Created automatically, read/delete through admin panel |

This satisfies the requirement that the app should involve CRUD operations on at least three conceptual entities.

## 4. Technology Stack

### Frontend
- React
- Vite
- React Router DOM
- Axios
- CSS modules / plain CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs for password hashing
- jsonwebtoken for JWT authentication
- dotenv for environment variables
- cors

### Database
- MongoDB local database or MongoDB Atlas

## 5. Folder Structure

```text
expense-tracker-assignment2/
├── backend/
│   ├── src/
│   │   ├── config/          # MongoDB connection
│   │   ├── middleware/      # JWT authentication and role checking
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express API routes
│   │   ├── utils/           # Activity logging helper
│   │   └── server.js        # Main backend server
│   ├── .env.example         # Example environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar and protected route components
│   │   ├── pages/           # Login, Register, Dashboard, Expenses, Budgets, Admin
│   │   ├── services/        # Axios API configuration
│   │   ├── styles/          # Global styling
│   │   └── App.jsx
│   ├── index.html
│   └── package.json
├── database/
│   └── sample-data.json     # Example database export/sample data
├── CONTRIBUTION.md          # Workload allocation
├── VIDEO_SCRIPT.md          # 3-minute demonstration script
└── README.md
```

## 6. How to Run the Application

### Step 1: Start MongoDB

Use local MongoDB:

```bash
mongod
```

Or use MongoDB Atlas and copy your connection string.

### Step 2: Run the backend

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### Step 3: Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

## 7. Demo Accounts

After running `npm run seed`, the following accounts are available:

### Admin
```text
Email: admin@example.com
Password: Admin123!
```

### Normal user
```text
Email: user@example.com
Password: User123!
```

## 8. API Summary

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login and receive JWT |
| POST | /api/auth/logout | Log logout activity |
| GET | /api/expenses | Get user expenses |
| POST | /api/expenses | Create expense |
| PUT | /api/expenses/:id | Update expense |
| DELETE | /api/expenses/:id | Delete expense |
| GET | /api/budgets | Get user budgets |
| POST | /api/budgets | Create budget |
| PUT | /api/budgets/:id | Update budget |
| DELETE | /api/budgets/:id | Delete budget |
| GET | /api/admin/users | Admin view users |
| PUT | /api/admin/users/:id | Admin update user |
| DELETE | /api/admin/users/:id | Admin delete user |
| GET | /api/admin/activities | Admin view activity logs |
| DELETE | /api/admin/activities/:id | Admin delete activity log |

## 9. Security Design

- Passwords are hashed using bcryptjs before being stored in MongoDB.
- JWT is used to protect private API routes.
- Role-based access control separates normal users and admins.
- Sensitive configuration is stored in `.env`, not hardcoded in source code.
- Frontend and backend include validation and error handling to avoid blank pages or unclear failures.

## 10. GitHub Submission Checklist

Before submitting, ensure the public GitHub repository contains:

- Source code for frontend and backend.
- `database/sample-data.json`.
- `README.md`.
- `CONTRIBUTION.md`.
- `.env.example`.
- Meaningful commit history.
- No `.env` file or hardcoded database password.

## 11. Video Demonstration Checklist

The video should be less than or equal to 3 minutes and should show:

1. Register and login.
2. Dashboard summary.
3. Create, search, update and delete expenses.
4. Create, update and delete budgets.
5. Admin login.
6. Admin manages users and views activities.
7. Explain that the app is a single-page React application connected to Express and MongoDB.
