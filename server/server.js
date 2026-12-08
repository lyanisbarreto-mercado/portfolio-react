/** @format */

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const projectRoutes = require("./routes/projectRoutes");

const app = express();

// Middleware
app.use(
	cors({
		origin: "http://localhost:3000",
	}),
);

app.use(express.json());

// Test Route
app.get("/", (req, res) => {
	res.send("Portfolio API is running!");
});

// Project Routes
app.use("/api/projects", projectRoutes);

// Connect to MongoDB and start server
const startServer = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);

		console.log("Connected to MongoDB!");

		const PORT = process.env.PORT || 5001;

		app.listen(PORT, () => {
			console.log(`Server running at http://localhost:${PORT}`);
		});
	} catch (error) {
		console.error("Server startup error:", error);
		process.exit(1);
	}
};

startServer();
