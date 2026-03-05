## Project Overview

The Academic Task Manager is a web-based task management system designed to help students organize their academic responsibilities. The application allows users to create, edit, archive, restore, and permanently delete tasks related to their courses.

This system demonstrates the implementation of **CRUD operations (Create, Read, Update, Delete)** together with a **soft delete mechanism**, where tasks can be archived instead of being permanently removed from the system.

The project is built using a **full-stack architecture** composed of:

- React (Frontend)
- Node.js and Express (Backend)
- MongoDB (Database)

---

## Features

### Add Task
Users can create a new academic task by entering the following information:

- Course
- Task Title
- Type (e.g., Lecture, Laboratory)
- Priority level

Once submitted, the task is stored in the database and displayed in the **Tasks section**.

---

### View Tasks
All active tasks are displayed in the **Tasks panel**. Each task appears as an individual card containing:

- Course name
- Task title
- Task type
- Priority level

Each task card includes buttons for editing, archiving, or deleting the task.

---

### Edit Task
Users can modify the information of an existing task using the **Edit button**. The updated task information is saved in the database and immediately reflected in the interface.

---

### Archive Task (Soft Delete)
Instead of permanently deleting tasks immediately, the system implements **soft deletion**.

When the **Archive button** is clicked, the task is moved from the **Tasks section** to the **Archived Tasks section**. The task remains stored in the database but is marked as archived.

---

### Restore Task
Archived tasks can be restored by clicking the **Restore button**, which moves the task back to the active tasks list.

---

### Delete Task (Hard Delete)
Users can permanently remove a task using the **Delete button**. This action deletes the task completely from the database.

---

## System Architecture

The system follows a **three-layer architecture**.

### Frontend

The frontend is built using **React** and handles the user interface and interaction with the backend API.

Main components include:

- `TaskForm.js` – Handles task creation
- `TaskList.js` – Displays active tasks
- `ArchiveList.js` – Displays archived tasks
- `App.js` – Main application layout

---

### Backend

The backend is implemented using **Node.js and Express**. It provides RESTful API endpoints that allow the frontend to perform operations such as:

- Creating tasks
- Retrieving tasks
- Updating tasks
- Archiving tasks
- Restoring tasks
- Deleting tasks

---

### Database

The system uses **MongoDB** to store task information. Each task document contains fields such as:

- `course`
- `title`
- `type`
- `priority`
- `archived`

The `archived` field determines whether the task appears in the **active tasks list** or the **archived tasks list**.

---

## Project Structure

```
CMSC129-Lab1-YapMM_OngCH
│
├── client
│   ├── public
│   └── src
│       ├── components
│       │   ├── TaskForm.js
│       │   ├── TaskList.js
│       │   └── ArchiveList.js
│       │
│       ├── services
│       │   └── taskService.js
│       │
│       ├── App.js
│       ├── App.css
│       └── index.js
│
├── server
│   ├── config
│   ├── controllers
│   └── routes
│
├── package.json
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```
git clone <repository-link>
```

---

### 2. Install Dependencies

Install dependencies for the **client**:

```
cd client
npm install
```

Install dependencies for the **server**:

```
cd server
npm install
```

---

### 3. Run the Server

Inside the server directory:

```
npm start
```

This will start the backend server and connect to MongoDB.

---

### 4. Run the Client

Inside the client directory:

```
npm start
```

The React application will run at:

```
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint | Description |
|------|------|------|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/archive/:id` | Archive a task |
| PATCH | `/api/tasks/restore/:id` | Restore a task |
| DELETE | `/api/tasks/:id` | Permanently delete a task |

---

## User Interface Layout

The interface consists of three main sections:

1. **Task Creation Form** – located at the top of the page  
2. **Tasks Section** – displays all active tasks  
3. **Archived Tasks Section** – displays archived tasks  

Each task is displayed as an individual **card-style container with rounded borders and shadows**, improving readability and visual organization.

---

## Conclusion

The Academic Task Manager demonstrates the implementation of **CRUD operations with soft deletion** in a full-stack web application. By integrating React, Node.js, Express, and MongoDB, the system provides a functional and responsive platform for organizing academic tasks.

This project highlights practical concepts such as RESTful APIs, component-based frontend development, and database integration in modern web development.
