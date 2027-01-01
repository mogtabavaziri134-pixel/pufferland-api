const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Pufferland API is running!",
        project: "Pufferland"
    });
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    project: "Pufferland",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});
app.post("/api/test", (req, res) => {
  res.json({
    status: "success",
    message: "POST request received successfully!",
    receivedData: req.body
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Pufferland API running on port ${PORT}`);
});