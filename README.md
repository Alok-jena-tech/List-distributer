# Task Distribution Platform

## Description
The **Task Distribution Platform** is a full-stack web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). It allows administrators to upload CSV or Excel files containing tasks, validate them, and distribute the tasks evenly among available agents.  

This project demonstrates file upload handling, CSV/Excel parsing, task distribution logic, and a responsive admin dashboard  access.

---

## Features
- Admin dashboard to manage agents and tasks
- Upload CSV/XLS/XLSX files with tasks (FirstName, Phone, Notes)
- Validate file format and data
- Even distribution of tasks among agents
- View tasks assigned to each agent
- Responsive UI using **React.js** and **Modular CSS**
- Authentication and authorization with JWT
- REST API built with **Node.js** and **Express.js**
- Persistent storage using **MongoDB**

---

## Tech Stack
- **Frontend:** React.js, Tailwind CSS, JavaScript  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Authentication:** JWT  
- **File Handling:** Multer  
- **Excel/CSV Parsing:** csv-parse, xlsx  

---

## Demo
video link

![Dashboard Screenshot](screenshots/dashboard.png)  
![Task Modal Screenshot](screenshots/tasks.png)  

---

## Installation

1. **Clone the repository**
   https://github.com/Alok-jena-tech/List-distributer.git
2.**Backend setup**
cd backend
npm install
3.**Frontend setup**
   cd ../frontend
npm install
4.**Environment Variable backend**
   PORT
   MONGO_URL
   JWT_SECRET
5. **Environment Variable frontend**
    VITE_BACKEND_URL
6.   **Running the App**
        for backend cd backend
            npm run dev
        for frontend cd frontend
            npm run dev

**Usage**

Login as an admin (you can create an initial admin manually in MongoDB).
Navigate to the Admin Dashboard.
Add agents using the "Add New Agent" button.
Upload a CSV/XLS/XLSX file containing tasks.
View distributed tasks for each agent by clicking "View Tasks".
     
  **Examples**

CSV Format: 
FirstName,Phone,Notes
John,9876543210,Task note 1
Alice,1234567890,Task note 2
Bob,5678901234,Task note 3

**Acknowledgements**

Multer for file uploads
csv-parse for CSV parsing
xlsx for Excel parsing
MongoDB for database management
sooner for toast

   
