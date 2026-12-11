/** @format */

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const projectRoutes = require("./routes/projectRoutes");

const app = express();

// Middleware
const allowedOrigins = ["http://localhost:3000", "https://portfolio-website-oddz.onrender.com",  process.env.CLIENT_URL].filter(
	Boolean,
);

app.use(
	cors({
		origin: allowedOrigins,
	}),
);

app.use(express.json());

// Test Route
app.get("/", (req, res) => {
	res.send("Portfolio API is running!");
});

// Project Routes
app.use("/api/projects", projectRoutes);

//Upload Routes
const path = require("path");
const uploadRoutes = require("./routes/uploadRoutes");

app.use(
    "/uploads",
    express.static(path.join(__dirname, "../public/uploads"))
);

app.use("/api/uploads", uploadRoutes);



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
