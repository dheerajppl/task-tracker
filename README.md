# Project & Task Management System (MERN Stack)

A simple Project & Task Management application built using the **MERN stack**.  
This system allows users to create projects, add tasks, and manage **nested sub-tasks using a recursive tree structure**.

---

## Features

- User Registration & Login
- JWT-based Authentication
- Create, View, and Delete Projects
- Add Tasks under Projects
- Support for Nested Sub-tasks (Unlimited Depth)
- Recursive Tree Rendering
- Expand / Collapse Task Tree
- Delete Task with all Child Tasks
- Delete Project with all Related Tasks
- Protected Routes
- Form Validation & API Error Handling

---

## Tech Stack Used

### Frontend
- React.js
- React Router DOM
- React Bootstrap
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt for Password Hashing

---

## Folder Structure

task-tracker/
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ ├── middleware/
│ └── server.js
│
├── frontend/
│ ├── components/
│ ├── pages/
│ ├── services/
│ └── src/
│
└── README.md

## Backend setup

cd backend
npm install
npm run start-dev

.env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

## Frontend Setup
cd frontend
npm install
npm start

## Authentication APIs

POST -> /api/auth/login  -> Login USer
POSt -> /api/auth/register ->  Register User

## Project Management APIs

POST -> /api/project  -> Create project
GET -> /api/project ->  List projects (logged-in user)
GET -> /api/aproject/:id  -> View project details
DELETE -> /api/project/:id ->  Delete project & all tasks

## Task Management APIs
POST	/api/tasks	Add task or sub-task
GET	/api/tasks/:projectId	Get tasks of a project
DELETE	/api/tasks/:id	Delete task & child tasks

