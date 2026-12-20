# Job Manager

Job Manager is a web application for tracking job applications. Create an account, sign in, add companies and positions, and keep each application’s status in one place.

## Features

- Create an account and sign in with email and password
- Protected dashboard for signed-in users
- Add job applications with company and position details
- View applications and their status (`pending`, `interview`, or `declined`)
- Edit and delete job records
- User-specific records: each account can access its own jobs

## Technologies

- **Frontend:** React, React Router, Axios, Bootstrap, Vite
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Authentication:** JSON Web Tokens (JWT), bcryptjs password hashing

## Application architecture

The project has separate `frontend` and `backend` applications. The React frontend calls the Express JSON API. The API connects to MongoDB through Mongoose. Registration and login issue JWTs; the frontend sends the token with protected job requests. Job records are associated with their creating user.

```text
Browser (React + Vite)
        │ HTTP / JSON, JWT
        ▼
Express API (Node.js)
   ├── /api/v1/auth
   └── /api/v1/jobs (authenticated)
        │ Mongoose
        ▼
     MongoDB
```

## Requirements

- Node.js and npm
- MongoDB, either local or hosted

## Setup and installation

Clone the repository and install each app’s dependencies:

```bash
git clone <your-public-repository-url>
cd <repository-folder>

cd backend
npm install
cd ../frontend
npm install
```

Create `backend/.env` with your MongoDB connection string and a private JWT secret:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job-manager
JWT_SECRET=replace-with-a-long-random-secret
```

For MongoDB Atlas, use your Atlas connection string for `MONGO_URI`. Keep `.env` files and real secrets out of GitHub.

Create `frontend/.env`:

```env
VITE_BACKEND=http://localhost:3000
```

## Run the application

Open two terminals from the repository folder.

Terminal 1, start the backend:

```bash
cd backend
npm run dev
```

The API listens on `http://localhost:3000`.

Terminal 2, start the frontend:

```bash
cd frontend
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Register an account, then use the dashboard to manage job applications.

### Register page


<img width="1920" height="895" alt="Screenshot 2026-12-20 175608" src="https://github.com/user-attachments/assets/d1782735-0fec-4aba-aa92-54f398682e14" />



### Login page


<img width="1921" height="896" alt="Screenshot 2026-12-20 175925" src="https://github.com/user-attachments/assets/085382d3-3617-4f6e-ac75-9954b4aa1815" />



