const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to MyAI Backend API"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "MyAI server is running"
    });
});

app.listen(PORT, () => {
    console.log(`MyAI server running on port ${PORT}`);
});