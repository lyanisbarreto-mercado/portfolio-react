/** @format */

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { useParams, Link } from "react-router-dom";


import "@mdxeditor/editor/style.css";

const API_URL = "http://localhost:5001";

const CreateNewProject = () => {
	
	const navigate = useNavigate()
	



	const [project, setProject] = useState({
			title: "",
			name: "",
			summary: "",
			image: "",
			url: "",
		})
		const [error, setError] = useState("");
	const [creating, setCreating] = useState(false);
	
	const handleChange = (e) => {
		const { name, value } = e.target;

		setProject((prev) => ({
			...prev,
			[name]: value,
		}))
	}

	const handleSubmit = async (e) => {
		e.preventDefault();

		setCreating(true);
		setError("");

		try {
			const response = await fetch(`${API_URL}/api/projects`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(project),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || "Unable to create Project")
			}

			navigate(
				`/portfolio-react/admin/projects/${encodeURIComponent(data.project.title)}`
			);
			
		} catch (err) {
			setError(err.message);
		} finally {
			setCreating(false);
		}
	};

	
	const imageUploadHandler = async (image) => {
		const formData = new FormData();

		formData.append("image", image);

		const response = await fetch(`${API_URL}/api/uploads`, {
			method: "POST",
			body: formData,
		});

		if (!response.ok) {
			throw new Error("Image upload failed.");
		}

		const data = await response.json();

		return data.url;
	};

	return (
		<main className="min-h-screen bg-gray-50 px-4 py-10 md:px-10">
			<div className="mx-auto max-w-6xl">
				{/* Page Header */}
				<header className="mb-8">
					<Link
						to="/portfolio-react/admin"
						className="mb-5 inline-block text-blue-700 hover:underline"
					>
						← Back to Admin Dashboard
					</Link>

					<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
						<div>
							<h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
								New Project
							</h1>
						</div>

						
					</div>
				</header>

				{/* Project Information */}
				<section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
					<h2 className="mb-4 text-xl font-bold">Project Information</h2>
					<form onSubmit={handleSubmit}>
						<div>
							<label className="mb-3 text-gray-600">Project Name</label>
							<input
								name="name"
								value={project.name}
								onChange={handleChange}
								placeholder="Project name"
								required
							/>
						</div>
						<div>
							<label className="mb-3 text-gray-600">Project slug</label>
							<input
								name="title"
								value={project.title}
								onChange={handleChange}
								placeholder="Project slug"
								required
							/>
						</div>
						<div>
							<label className="mb-3 text-gray-600">Project Summary</label>
							<input
								name="summary"
								value={project.summary}
								onChange={handleChange}
								placeholder="Project summary"
								required
								rows={3}
							/>
						</div>

						<div>
							<label className="mb-3 text-gray-600">Project Image</label>
							<input
								name="image"
								value={project.image}
								onChange={handleChange}
								placeholder="Image path or URL"
								required
							/>
						</div>

						<div>
							<label className="mb-3 text-gray-600">Project URL</label>
							<input
								name="url"
								type="url"
								value={project.url}
								onChange={handleChange}
								placeholder="Project url"
								required
							/>
						</div>

						<button
							type="submit"
							disabled={creating}
							className="rounded-lg bg-blue-600 px-5 py-3 text-white disabled:opacity-50">{creating ? "Creating..." : "Create Project"} </button>
					</form>

				</section>
					
			</div>
		</main>
	);
};

export default CreateNewProject;
