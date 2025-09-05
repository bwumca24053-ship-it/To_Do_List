# 📝 To-Do App (MERN Stack)

A simple **To-Do application** built with **HTML, CSS, JavaScript (frontend)** and **Node.js, Express, MongoDB (backend)**.  
This project demonstrates how to manage tasks using RESTful APIs and a MongoDB database.

---

## 🚀 Features
- Add, update, delete tasks  
- REST API with Express.js  
- MongoDB for persistent storage  
- CORS enabled for frontend–backend communication  
- Simple and responsive frontend (HTML, CSS, JS)

---

## 📂 Project Structure
```
.
├── backend/
│   ├── index.js             # Main server file
│   ├── db/Connect.js        # MongoDB connection
│   ├── routes/taskRoutes.js # Task API routes
│   └── models/Task.js       # Mongoose schema/model
├── frontend/
│   ├── index.html           # Homepage
│   ├── style.css            # Styles
│   └── script.js            # Frontend logic
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repo
```bash
git clone https://github.com/your-username/todoapp.git
cd todoapp
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create MongoDB connection in **`db/Connect.js`** (already set for local `mongodb://127.0.0.1:27017/todoapp`).

### 3. Run Backend
```bash
node index.js
```
Server will start on 👉 `http://localhost:5000`

### 4. Frontend Setup
Open **`frontend/index.html`** in your browser.  
Make sure backend is running for API calls.

---

## 🛠 API Endpoints

| Method | Endpoint          | Description           |
|--------|------------------|-----------------------|
| GET    | `/api/tasks`     | Fetch all tasks       |
| POST   | `/api/tasks`     | Add a new task        |
| PUT    | `/api/tasks/:id` | Update a task by ID   |
| DELETE | `/api/tasks/:id` | Delete a task by ID   |


## 💡 Future Improvements
- User authentication (login/register)  
- Mark tasks as completed  
- Deploy on **Render/Netlify/Vercel**  

---

## 👨‍💻 Authors
- **Prakash Chandra Satpaty**  
- **Neha Saha**  
