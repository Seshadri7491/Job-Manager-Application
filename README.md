# 💼 Job Manager

A full-stack job application tracking system built with React, Node.js, Express, and MongoDB.

Job Manager is a web application that helps users organize and manage their job search from a single dashboard. Users can create an account, add job applications, track their application status, and update or delete records as their job search progresses.

## 🌐 Live Demo

**Deployment:** https://job-manager-application-frontend.vercel.app/

## ✨ Features

- **User Authentication:** Register and log in using JWT authentication.
- **Add Applications:** Save company names and job positions.
- **Track Application Status:** Monitor applications using three statuses.
  - Pending
  - Interview
  - Declined
- **Update Applications:** Edit existing application details and statuses.
- **Delete Applications:** Remove applications that are no longer needed.
- **Personal Dashboard:** Manage your own job application records.
- **Protected API Routes:** Job application endpoints require authentication.

## 🛠️ Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | React, React Router, Bootstrap |
| Build Tool | Vite |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |

## 📁 Project Structure

```text
Job-Manager/
├── backend/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── router.jsx
│   └── .env
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm (included with Node.js)
- MongoDB or a MongoDB Atlas database
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Job-Manager
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```dotenv
MONGO_URI=<mongodb_connection_string>
JWT_SECRET=<secure_secret_key>
```

Create another `.env` file inside the `frontend` directory.

```dotenv
VITE_BACKEND=http://localhost:3000
```

### 4. Run the Application

Open two terminals from the project root.

**Backend**

```bash
cd backend
npm run dev
```

**Frontend**

```bash
cd frontend
npm run dev
```

Once both servers are running, open the URL displayed by Vite in your browser.

| Service | Default URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |

## 🔗 API Endpoints

All API endpoints are prefixed with `/api/v1`.

### Authentication Routes

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate an existing user |

### Job Application Routes

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/jobs` | Retrieve job applications |
| POST | `/jobs` | Create a new application |
| GET | `/jobs/:id` | Retrieve a specific application |
| PATCH | `/jobs/:id` | Update an application |
| DELETE | `/jobs/:id` | Delete an application |

**Note:** Job application routes require authentication. Users must be logged in to access their application records.

## 🏗️ How It Works

1. Users create an account or log in.
2. The backend authenticates users using JWT.
3. Authenticated users can add job application details.
4. The Express API processes requests and communicates with MongoDB through Mongoose.
5. Users can view, update, and delete their job applications through the dashboard.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT is used for user authentication.
- Protected routes restrict access to authenticated users.
- Environment variables are used to store sensitive configuration.

## 🚀 Future Improvements

- [ ] Add application deadlines and reminders.
- [ ] Add search and filtering options.
- [ ] Add application statistics and analytics.
- [ ] Add pagination for large application lists.
- [ ] Add deployment and a live demo.
- [ ] Improve the dashboard with additional visualizations.

## 📄 License

This project is licensed under the ISC License.
