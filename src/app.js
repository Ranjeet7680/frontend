const io = new Server(server, {
  cors: {
    origin: [
      "https://starlit-starlight-1ddda5.netlify.app",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST"]
  }
});
