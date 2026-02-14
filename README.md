# Hospital Management System (Authentication Module)

This project is a React (Frontend) and Node.js/Express (Backend) application with MongoDB for user authentication and role-based dashboard.

## 🚀 Features
- **Frontend**:
  - Sign Up Page (Validations, Role Selection)
  - Sign In Page (Role-based Logic)
  - Dashboard (Sidebar, Welcome Section, Patient Info, Appointments)
  - Glassmorphism UI Design (Vanilla CSS)
  - Protected Routes
- **Backend**:
  - REST API with Express
  - MongoDB Integration (Mongoose)
  - JWT Authentication
  - Bcrypt Password Hashing
  - Secure API Endpoints

## 🛠 Tech Stack
- **Frontend**: React, TypeScript, Vanilla CSS, Axios, Lucide React
- **Backend**: Node.js, Express, MongoDB, Mongoose, JSONWebToken, Body-Parser, Cors, Dotenv

## 📂 Folder Structure
```
/backend
    /config       - Database connection
    /models       - Mongoose schema (User)
    /routes       - Authentication routes
    /middleware   - Auth middleware
    server.js     - Main server file
/frontend
    /src
        /components - Reusable components (Sidebar)
        /pages      - Login, Register, Dashboard
        /context    - Auth Context
        App.tsx     - Main App with Routes
        index.css   - Global Styles
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following content:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/hospital_management
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the backend server:
   ```sh
   npm start
   # or
   node server.js
   ```
   The server will run on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.

### 3. Usage
1. Open your browser and go to `http://localhost:5173`.
2. Click on "Register" to create a new account.
3. Choose a role (Patient, Doctor, Admin). Note: Dashboard is customized for Patient view currently.
4. After successful registration, you will be automatically logged in or redirected to login.
5. Login with your credentials.
6. View the Dashboard with your user details.

## 📝 API Endpoints
- `POST /api/auth/register` - Create a new user
- `POST /api/auth/login` - Authenticate user & get token
- `GET /api/auth/user` - Get authenticated user details (Protected)

## 🗄 Database Setup
- Install MongoDB locally or use a cloud instance.
- Ensure MongoDB is running on `mongodb://localhost:27017` (default port).
- The application will automatically create the `hospital_management` database and `users` collection upon first registration.

## 🧪 Testing
- Backend API can be tested using Postman or cURL.
- Frontend includes form validation and error handling.
- Check browser console for any errors.
