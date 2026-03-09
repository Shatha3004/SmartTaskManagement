Smart Task Manager

A full-stack task management web application that allows users to create, organize, and track tasks with deadlines. The application provides secure authentication, task analytics, and automated deadline reminders.

Features

• User Registration and Login with secure authentication
• JWT-based authorization for protected APIs
• Create, update, delete, and manage tasks
• Task status tracking (Pending / Completed)
• Dashboard with task progress visualization
• Deadline tracking with email notification support
• Secure API communication between frontend and backend
• Responsive and user-friendly interface

Tech Stack
Frontend

React

Axios

React Router

CSS

Backend

Spring Boot

Spring Security

JWT Authentication

Spring Data JPA

REST APIs

Database

MySQL

Additional Tools

Maven

Git & GitHub

Postman

Project Architecture
Backend (Spring Boot)

controller
service
repository
model
security
dto
config
Frontend (React)

src
 ├── components
 ├── pages
 ├── services
 ├── context
 ├── css
 └── utils
Installation
1 Clone the Repository
git clone https://github.com/yourusername/smart-task-manager.git
Backend Setup

Navigate to backend folder

cd backend

Run the application

mvn spring-boot:run

Backend will start at

http://localhost:8080
Frontend Setup

Navigate to frontend folder

cd frontend

Install dependencies

npm install

Run the React application

npm start

Frontend will run at

http://localhost:3000
API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Task Management
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/{id}
DELETE /api/tasks/{id}
PATCH  /api/tasks/{id}/complete
Screenshots

You can add screenshots here after deployment.

Login Page
Register Page
Dashboard
Task Management Interface
Future Improvements

• Drag and drop task board (Kanban style)
• Push notifications for deadlines
• Dark mode UI
• Task categories and tagging
• Mobile responsive improvements
