
# Student REST API

A RESTful API built using **Node.js, Express.js, and MongoDB** to perform CRUD (Create, Read, Update, Delete) operations on student records.

## 🚀 Features

- **POST /students** – Add a new student.
- **GET /students** – Retrieve all students.
- **PUT /students/:id** – Update an existing student's details.
- **DELETE /students/:id** – Delete a student using their ID.
- MongoDB integration for storing student records.
- JSON-based request and response handling.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose

## 📁 Project Structure

```text
Student-REST-API/
│
├── models/
│   └── Student.js
│
├── node_modules/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

*Note: Adjust the structure according to your actual project files.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project directory

```bash
cd Student-REST-API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure MongoDB

Make sure MongoDB is running and configure your MongoDB connection string in your project.

Example:

```javascript
mongoose.connect('mongodb://127.0.0.1:27017/studentDB');
```

### 5. Start the server

```bash
node server.js
```

The server will run on:

```text
http://localhost:3000
```

## 📌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## 🧪 Testing

You can test the API using **Postman** or Thunder Client.

### Example POST Request

**Endpoint:**
```http
POST http://localhost:3000/students
```

**Request Body (JSON):**

```json
{
  "name": "Rahul Sharma",
  "rollNumber": 101
}
```

### Example GET Request

```http
GET http://localhost:3000/students
```

Returns all student records stored in MongoDB.

### Example PUT Request

```http
PUT http://localhost:3000/students/STUDENT_ID
```

### Example DELETE Request

```http
DELETE http://localhost:3000/students/STUDENT_ID
```

Replace `STUDENT_ID` with the actual MongoDB document ID.

## 📚 Learning Outcomes

- Understanding REST API architecture.
- Implementing CRUD operations using Express.js.
- Connecting Node.js applications with MongoDB.
- Working with Mongoose for database operations.
- Testing APIs using Postman.

---

**Developed as a backend development practice project.**
