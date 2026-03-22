import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:5000");

function App() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  
  

  const joinRoom = () => {
  if (room !== "" && name !== "") {
    socket.emit("join_room", { name, room });
  }
};

const sendMessage = () => {
  if (message !== "" && name !== "" && room !== "") {
    const msgData = {
      room: room,
      name: name,
      message: message,
    };

    socket.emit("send_message", msgData);
    setMessage("");
  }
};

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, []);

 

  return (

    <div className="container">
      <div className="chat-box">

        <h1>💬 Chat App</h1>

        <input
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Enter room ID"
          onChange={(e) => setRoom(e.target.value)}
        />

        <button onClick={joinRoom}>Join Room</button>


        <div className="messages">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={
                msg.name === name ? "message right" : "message left"
              }
            >
              <span className="sender">{msg.name}</span>
              <p>{msg.message}</p>
            </div>
          ))}
        </div>

        <input
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>Send</button>

      </div>
    </div>
  );
}

export default App;