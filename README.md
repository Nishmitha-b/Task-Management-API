---
# Task Management API

A simple **Task Management REST API** built with **Node.js, Express, and Swagger (OpenAPI 3.0)**.
This project demonstrates CRUD operations with proper API documentation.

---

## Features

* Create, Read, Update, Delete (CRUD) tasks
* API documentation with Swagger UI
* Environment variables using `.env`
* Well-structured project with routes & swagger docs

---

## Tech Stack

* **Node.js**
* **Express.js**
* **Swagger (OpenAPI 3.0)**
* **dotenv**

---

##  Project Structure

```
Task-Management-API/
│
├── routes/          # Task routes (CRUD operations)
│   └── tasks.js
│
├── swagger/         # API Documentation
│   └── swagger.yaml
│
├── .env             # Environment variables
├── server.js        # Entry point
├── package.json     # Dependencies
├── requirements.txt # Dependencies (for quick view)
└── README.md        # Project info
```

---

##  Installation & Setup

1. Clone the repo:

   ```bash
   git clone https://github.com/your-username/Task-Management-API.git
   cd Task-Management-API
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Create `.env` file:

   ```
   PORT=5000
   ```
4. Start the server:

   ```bash
   node server.js
   ```

---

## 📑 API Endpoints

### Base URL → `http://localhost:5000`

| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| GET    | /tasks      | Get all tasks     |
| GET    | /tasks/{id} | Get task by ID    |
| POST   | /tasks      | Create a new task |
| PUT    | /tasks/{id} | Update task       |
| DELETE | /tasks/{id} | Delete task       |

---

## 📖 Swagger Docs

Once the server is running, open:
👉 [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

---

##  Sample Response

**GET /tasks**

```json
[
  { "id": 1, "title": "Learn Node.js", "completed": false },
  { "id": 2, "title": "Build API", "completed": false }
]
```

---

##  Author

* Nishmitha B

---

