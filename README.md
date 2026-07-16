# 🚀 CodeRoom

A **Real-Time Collaborative Code Editor** built with **React, Vite, Node.js, Express, Socket.IO, and Monaco Editor**. CodeRoom allows multiple users to join the same room, write code together in real time, and execute programs directly from the browser using the Judge0 API.

---

## ✨ Features

- 👥 Real-time collaborative coding
- 🔗 Join or create coding rooms
- ⚡ Instant code synchronization using Socket.IO
- 🧠 Monaco Editor (VS Code Editor)
- 🌐 Multi-language support
  - JavaScript
  - Python
  - Java
  - C++
- ▶️ Run code directly from the editor
- 📥 Custom input support
- 📤 Output console
- 👀 Live user list
- ⌨️ Typing indicator
- 🎨 Clean and responsive UI

---

# 🛠️ Tech Stack

### Frontend

- React
- Vite
- Monaco Editor
- Socket.IO Client
- UUID

### Backend

- Node.js
- Express.js
- Socket.IO
- Axios
- Dotenv

### Code Execution

- Judge0 API (RapidAPI)

---

# 📁 Project Structure

```
CodeRoom/
│
├── backend/
│   ├── index.js          # Express + Socket.IO server
│   └── .env              # Environment variables
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── package.json
├── .gitignore
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone https://github.com/your-username/CodeRoom.git

cd CodeRoom
```

---

## 2. Install Backend Dependencies

From the project root:

```bash
npm install
```

---

## 3. Install Frontend Dependencies

```bash
cd frontend

npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **backend** folder.

```
backend/.env
```

Add your Judge0 RapidAPI key:

```env
JUDGE0_KEY=YOUR_RAPIDAPI_KEY
```

You can obtain one from:

https://rapidapi.com/judge0-official/api/judge0-ce

---

# ▶️ Running the Project

## Start Backend Server

From the project root:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:3000
```

---

## Start Frontend

Open another terminal:

```bash
cd frontend

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🚀 How It Works

### Step 1

Enter your name and a room ID.

### Step 2

Create a new room or join an existing one.

### Step 3

Everyone in the room edits the same code simultaneously.

### Step 4

Changes are synchronized instantly through Socket.IO.

### Step 5

Choose a programming language.

### Step 6

Write optional input.

### Step 7

Click **Run** to execute the code.

### Step 8

The backend sends the code to the Judge0 API and displays the output for everyone in the room.

---

# 📡 Socket Events

## Client → Server

| Event | Description |
|--------|-------------|
| join | Join a coding room |
| codeChange | Broadcast code changes |
| languageChange | Change programming language |
| compileCode | Execute code |
| typing | Notify typing status |
| leaveRoom | Leave current room |

---

## Server → Client

| Event | Description |
|--------|-------------|
| codeUpdate | Synchronize code |
| languageUpdate | Synchronize language |
| codeResponse | Return execution output |
| userJoined | Update connected users |
| userTyping | Display typing indicator |

---

# Supported Languages

| Language | Judge0 ID |
|-----------|-----------|
| JavaScript | 63 |
| Python | 71 |
| Java | 62 |
| C++ | 54 |

---
