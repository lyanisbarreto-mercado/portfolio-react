/** @format */

const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const router = express.Router();

// Point to the React public/uploads folder
const uploadDirectory = path.resolve(__dirname, "../../public/uploads");

// Create the folder if it doesn't exist
fs.mkdirSync(uploadDirectory, { recursive: true });

// Configure where uploaded images are stored
const storage = multer.diskStorage({
	destination: (req, file, callback) => {
		callback(null, uploadDirectory);
	},

	filename: (req, file, callback) => {
		const extension = path.extname(file.originalname).toLowerCase();
		callback(null, `${crypto.randomUUID()}${extension}`);
	},
});

// Only allow image files
const fileFilter = (req, file, callback) => {
	if (file.mimetype.startsWith("image/")) {
		callback(null, true);
	} else {
		callback(new Error("Only image files are allowed."));
	}
};

const upload = multer({
	storage,
	fileFilter,
	limits: {
		fileSize: 5 * 1024 * 1024, // 5 MB
	},
});

// Upload endpoint
router.post("/", upload.single("image"), (req, res) => {
	if (!req.file) {
		return res.status(400).json({
			message: "No image was uploaded.",
		});
	}

	const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

	res.status(201).json({
		url: imageUrl,
	});
});

module.exports = router;
