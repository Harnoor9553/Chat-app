const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const path = require("path");

app.use(express.static(path.join(__dirname, "../public")));

io.on("connection", (socket) => {
    console.log("User connected");

    // when a new user joins
    socket.on("new-user-joined", (name) => {
        socket.username = name;
        socket.broadcast.emit("user-joined", name);
    });

    // when a user sends a message
    socket.on("send", (data) => {
        socket.broadcast.emit("receive", {
            name: socket.username,
            message: data.message
        });
    });

    // when a user disconnects
    socket.on("disconnect", () => {
        if (socket.username) {
            socket.broadcast.emit("left", socket.username);
        }
    });
});

http.listen(8000, () => {
    console.log("Server running on http://localhost:8000");
});
