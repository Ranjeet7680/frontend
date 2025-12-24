import { io } from "socket.io-client";

// ✅ FINAL Render backend URL
const SOCKET_URL = "https://idc-backend-1.onrender.com";

// Create socket connection
const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionAttempts: 5
});

// Connection events
socket.on("connect", () => {
  console.log("✅ Connected to WebSocket server:", socket.id);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected from WebSocket server");
});

socket.on("connect_error", (error) => {
  console.error("❌ Socket connection error:", error.message);
});

export default socket;
