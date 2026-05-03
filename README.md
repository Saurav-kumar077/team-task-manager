# Team Task Manager

A full-stack web application where users can create projects, assign tasks, and track progress with role-based access control (Admin/Member).

## Live Demo
- Frontend: [Add frontend URL here]
- Backend API: [Add backend URL here]

## GitHub Repository
https://github.com/Saurav-kumar077/team-task-manager

## Features

- Authentication (Signup/Login) with JWT
- Role-based access control (Admin/Member)
- Project creation and team management
- Task creation, assignment and status tracking
- Dashboard with task stats (Total, Todo, In Progress, Done, Overdue)
- REST API with proper validations
- MongoDB database with proper relationships

## Tech Stack

**Frontend:**
- React.js
- Tailwind CSS
- Axios
- React Router DOM
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt.js

## Project Structure
team-task-manager/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   └── taskRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Projects.jsx
│   │   └── ProjectDetail.jsx
│   ├── api.js
│   └── App.jsx
└── package.json
## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | Login user |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | Get all projects |
| POST | /api/projects | Create a project (Admin only) |
| GET | /api/projects/:id | Get project by ID |
| POST | /api/projects/:id/members | Add member (Admin only) |
| DELETE | /api/projects/:id | Delete project (Admin only) |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks/dashboard | Get dashboard stats |
| GET | /api/tasks/:projectId | Get tasks by project |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update task status |
| DELETE | /api/tasks/:id | Delete task (Admin only) |

## Role Based Access

| Action | Admin | Member |
|--------|-------|--------|
| Create project | Yes | No |
| Add members | Yes | No |
| Create task | Yes | Yes |
| Update task status | Yes | Yes |
| Delete task | Yes | No |
| View all projects | Yes | Own only |

## Getting Started Locally

### Prerequisites
- Node.js v18+
- MongoDB

### Backend Setup
cd backend
npm install
npm run dev

### Frontend Setup
cd frontend
npm install
npm run dev

### Environment Variables
Create a .env file in the backend folder:
PORT=5000
MONGO_URI=mongodb://localhost:27017/teamtaskmanager
JWT_SECRET=mysecretkey123

## Deployment
- Backend deployed on Render
- Frontend deployed on Render
- Database on MongoDB Atlas

## Author
Saurav Kumar
GitHub: https://github.com/Saurav-kumar077