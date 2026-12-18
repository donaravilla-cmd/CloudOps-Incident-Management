
const express = require("express");
const cors = require("cors");
const incidentRoutes = require("./routes/incidentRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/incidents", incidentRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "CloudOps API is running!"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`CloudOps server running on port ${PORT}`);
    });
};

startServer();
