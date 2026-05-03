# Team Task Manager Web Application

## Overview
This is a full-stack Task Manager application built using the MERN stack (MongoDB, Express.js, React, Node.js). The application allows users to create projects, assign tasks, and track progress efficiently.

---

## Features
- User authentication (Login / Signup)
- Admin dashboard for project and task management
- Create and manage projects
- Assign tasks to users
- Track task status (Pending / Completed / Overdue)
- Dashboard with task statistics and progress tracking
- Secure API with JWT authentication

---

## Tech Stack

### Frontend
- React (Vite)
- CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Tools
- Axios
- JWT Authentication
- Render (Backend Deployment)
- Vercel (Frontend Deployment)

---

## Project Structure
Task-manger/
├── client/ (React frontend)
├── server/ (Node backend)


---

## Installation

### 1. Clone the repository
git clone https://github.com/Nitinkumar7504/Task-manger.git

### 2. Install dependencies

Frontend:
cd client
npm install


Backend:

cd server
npm install


### 3. Setup Environment Variables

Create a `.env` file in the `server` folder and add:


MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret


### 4. Run the application

Backend:

npm start


Frontend:

npm run dev


---

## Deployment
- Backend hosted on Render
- Frontend hosted on Vercel

---

## Live URLs
- Frontend: https://taskmanger-nine.vercel.app
- Backend: https://task-manger-sht7.onrender.com

---

## Author
Nitin Kumar
