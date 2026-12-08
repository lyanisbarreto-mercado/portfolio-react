/** @format */

const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			unique: true,
		},
		name: {
			type: String,
			required: true,
		},
		summary: {
			type: String,
			default: "",
		},
		image: {
			type: String,
			default: "",
		},
		url: {
			type: String,
			default: "",
		},
		content: {
			type: String,
			default: "",
		},
	},
	{
		timestamps: true,
		collection: "ProjectList",
	},
);

module.exports = mongoose.model("Project", projectSchema);
