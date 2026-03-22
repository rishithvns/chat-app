const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // JOIN ROOM
  socket.on("join_room", (data) => {
    const { name, room } = data;

    socket.join(room);
    socket.room = room;
    socket.name = name;

    console.log(`${name} joined room ${room}`);
  });

  // SEND MESSAGE
  socket.on("send_message", (data) => {
    if (socket.room) {
      io.to(socket.room).emit("receive_message", data);
    }
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});



server.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});