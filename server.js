const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const requirementRoutes = require("./routes/requirements");

dotenv.config();

const app = express();
const server = require("http").createServer(app);
const io = require("socket.io")(server, {
    cors: {
        origin: "https://gropratle-frontend-assignment.vercel.app/",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Make io accessible in routes
app.set("io", io);

// Routes
app.use("/api/requirements", requirementRoutes);

// Database Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/event-requirements";
mongoose
    .connect(MONGODB_URI)
    .then(() => console.log(" MongoDB Connected"))
    .catch((err) => console.error(" MongoDB Connection Error:", err));

const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
});
