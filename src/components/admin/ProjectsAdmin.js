/** @format */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import ProjectPreview from "../ProjectPreview";

const API_URL = "http://localhost:5001";

const ProjectAdmin = () => {
	const navigate = useNavigate();

	const [projects, setProjects] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");


	const [newProject, setNewProject] = useState({
		title: "",
		name: "",
		summary: "",
		image: "",
		url: "",
	})
	const [createError, setCreateError] = useState("");
	const [creating, setCreating] = useState(false);

	// Retrieve all projects from MongoDB
	useEffect(() => {
		const fetchProjects = async () => {
			try {
				const response = await fetch(`${API_URL}/api/projects`);

				if (!response.ok) {
					throw new Error("Unable to retrieve projects.");
				}

				const data = await response.json();
				setProjects(data);
			} catch (error) {
				console.error("Projects fetch error:", error);
				setError(error.message);
			} finally {
				setLoading(false);
			}
		};

		fetchProjects();
	}, []);

	// Loading state
	if (loading) {
		return (
			<div className="page p-8 text-center">
				<h2 className="text-2xl font-semibold">Loading projects...</h2>
			</div>
		);
	}

	// Error state
	if (error) {
		return (
			<div className="page p-8 text-center">
				<p className="text-red-600">{error}</p>
			</div>
		);
	}

	return (
		<div className="page pb-[120px]">
			<title>Lyanis Barreto — Project Admin</title>

			<div className="mb-8">
				<h1 className="text-4xl font-bold">Manage Projects</h1>
				<h2 className="mt-2 text-gray-600">Admin Page — Editable Projects</h2>
				<button className="rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50">
					Create New Project
				</button>
			</div>

			<div className="grid gap-10 md:grid-cols-3">
				{projects.map((project) => (
					<div className="project-button" key={project._id || project.title}>
						<ProjectPreview
							title={project.title}
							name={project.name}
							summary={project.summary}
							url={project.url}
							image={project.image}
							onOpen={() =>
								navigate(
									`/portfolio-react/admin/projects/${encodeURIComponent(project.title)}`,
								)
							}
						/>
					</div>
				))}
			</div>

			{projects.length === 0 && (
				<p className="p-8 text-center text-gray-500">No projects found.</p>
			)}
		</div>
	);
};

export default ProjectAdmin;
