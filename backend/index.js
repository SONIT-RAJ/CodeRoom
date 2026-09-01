import "dotenv/config"; // Loads your env variables from the .env file
import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const languageMap = {
  javascript: 63, // Node.js
  python: 71,
  java: 62,
  cpp: 54,
};

const app = express();
const server = http.createServer(app);
const allowedFrontendOrigin = process.env.FRONTEND_URL || "*";
const io = new Server(server, {
  cors: {
    origin: allowedFrontendOrigin,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const rooms = new Map();

io.on("connection", (socket) => {
  console.log("User Connected", socket.id);

  let currentRoom = null;
  let currentUser = null;

  socket.on("join", ({ roomId, userName }) => {
    if (currentRoom) {
      socket.leave(currentRoom);
      rooms.get(currentRoom).users.delete(currentUser);
      io.to(currentRoom).emit(
        "userJoined",
        Array.from(rooms.get(currentRoom).users)
      );
    }

    currentRoom = roomId;
    currentUser = userName;
    socket.join(roomId);

    if (!rooms.has(roomId)) {
      rooms.set(roomId, { users: new Set(), code: "// start code here" });
    }

    rooms.get(roomId).users.add(userName);
    socket.emit("codeUpdate", rooms.get(roomId).code);
    io.to(roomId).emit("userJoined", Array.from(rooms.get(currentRoom).users));
  });

  socket.on("codeChange", ({ roomId, code }) => {
    if (rooms.has(roomId)) {
      rooms.get(roomId).code = code;
    }
    socket.to(roomId).emit("codeUpdate", code);
  });

  socket.on("leaveRoom", () => {
    if (currentRoom && currentUser) {
      rooms.get(currentRoom).users.delete(currentUser);
      io.to(currentRoom).emit(
        "userJoined",
        Array.from(rooms.get(currentRoom).users)
      );
      socket.leave(currentRoom);
      currentRoom = null;
      currentUser = null;
    }
  });

  socket.on("typing", ({ roomId, userName }) => {
    socket.to(roomId).emit("userTyping", userName);
  });

  socket.on("languageChange", ({ roomId, language }) => {
    io.to(roomId).emit("languageUpdate", language);
  });

  socket.on(
    "compileCode",
    async ({ code, roomId, language, input }) => {
      try {
        if (!rooms.has(roomId)) return;

        const language_id = languageMap[language];

        // Fallback key directly from your message if the .env file is missing/uncached
        const apiKey = process.env.JUDGE0_KEY || "ab2e9c3104msh1bbe6d326aef7f6p1ffa71jsn844d209e717a";

        const response = await axios.post(
          "https://judge0-ce.p.rapidapi.com/submissions?wait=true&base64_encoded=false",
          {
            source_code: code,
            language_id,
            stdin: input,
          },
          {
            headers: {
              "Content-Type": "application/json",
              "X-RapidAPI-Key": apiKey,
              "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
            },
          }
        );

        const room = rooms.get(roomId);
        room.output =
          response.data.stdout ||
          response.data.stderr ||
          response.data.compile_output ||
          response.data.message ||
          "";

        // Structured exactly for App.jsx compatibility
        io.to(roomId).emit("codeResponse", {
          run: {
            output: room.output,
          },
        });
      } catch (err) {
        console.error("Execution Error:", err.response?.data || err.message);

        let errorMessage = "Execution failed.";

        // Let the user know if their RapidAPI quota or subscription limits have issues
        if (err.response?.data?.message) {
          errorMessage = `Error: ${err.response.data.message}`;
        }

        io.to(roomId).emit("codeResponse", {
          run: {
            output: errorMessage,
          },
        });
      }
    }
  );

  socket.on("disconnect", () => {
    if (currentRoom && currentUser) {
      rooms.get(currentRoom).users.delete(currentUser);
      io.to(currentRoom).emit(
        "userJoined",
        Array.from(rooms.get(currentRoom).users)
      );
    }
    console.log("user Disconnected");
  });
});

const port = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const frontendDistPath = path.join(projectRoot, "frontend", "dist");

app.use(express.static(frontendDistPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendDistPath, "index.html"));
});

server.listen(port, () => {
  console.log("Server running on port 5000");
});