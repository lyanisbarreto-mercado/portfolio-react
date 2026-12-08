const express = require("express");

const router = express.Router();

const Project = require("../models/Project");

//Get all Projects
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve projects",
            error: error.message
        });
    }
});

//Get One project
router.get("/:id", async (req, res) => {
	console.log("Individual project requested:", req.params.id);

	try {
		const project = await Project.findOne({ title: req.params.id });

		console.log("Project found:", project);

		if (!project) {
			return res.status(404).json({ message: "Project not found" });
		}

		res.json(project);
	} catch (error) {
		console.error("Error retrieving project:", error);
		res.status(500).json({
			message: "Unable to retrieve project",
			error: error.message,
		});
	}
});

//Update Project

router.put("/:id", async (req, res) => {
    try {
        const updatedProject = await Project.findOneAndUpdate(
            { title: req.params.id },
            {

                $set: {
                    content: req.body.content
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProject) {
            return res.status(404).json({
                message: "Project not found"
            });
        }
        res.json({
            message: "Project Updated Successfully!",
            project: updatedProject
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update Project",
            error: error.message
        });
    }

});

module.exports = router