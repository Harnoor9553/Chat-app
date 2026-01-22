# Realtime Chat Application

A real-time web chat application that allows multiple users to communicate instantly using WebSockets. Built with Node.js, Express, and Socket.IO, focusing on clean architecture and real-time event handling.

---

## Features
- Real-time messaging without page refresh
- Multiple users can join and chat simultaneously
- Typing indicator to show when a user is composing a message
- User join and leave notifications
- Simple and clean chat-style UI

---

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Realtime Communication: Socket.IO
- Version Control: Git and GitHub

---

## Project Structure
realtime-chat-app
│
├── nodeServer
│   ├── index.js        # Server-side Socket.IO logic
│   ├── package.json
│   └── node_modules
│
├── public
│   ├── index.html      # Frontend UI
│   ├── css/style.css   # Styling
│   └── js/client.js    # Client-side socket logic
│
└── .gitignore
---

## How It Works
- The client establishes a persistent WebSocket connection with the server using Socket.IO.
- Users emit events when they join, type, or send messages.
- The server listens for these events and broadcasts relevant data to other connected clients.
- Messages and status updates appear instantly on all connected browsers.

---

## How to Run Locally
# install dependencies
cd nodeServer
npm install

# start the server
nodemon index.js
Open the application in your browser:
http://localhost:8000
---

## Key Learnings
- Understanding real-time communication using WebSockets
- Event-driven client-server architecture
- Managing user state with Socket.IO
- Structuring a full-stack project cleanly

---

## Future Improvements
- Message timestamps
- Chat rooms
- Message storage using MongoDB
- Deployment to a cloud platform

---

## Author
Harnoor Kaur  
GitHub: https://github.com/Harnoor9553
