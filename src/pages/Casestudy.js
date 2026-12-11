/** @format */

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

const Casestudy = () => {
	const { id } = useParams();

	const [project, setProject] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const [imageModal, setImageModal] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);

	// Fetch project from MongoDB
	useEffect(() => {
		const fetchProject = async () => {
			try {
				setLoading(true);
				setError("");

				const response = await fetch(
					`${API_URL}/api/projects/${encodeURIComponent(id)}`,
				);

				if (!response.ok) {
					throw new Error("Unable to retrieve project.");
				}

				const data = await response.json();

				console.log("Case study received:", data);

				setProject(data);
			} catch (error) {
				console.error("Case study fetch error:", error);
				setError(error.message);
			} finally {
				setLoading(false);
			}
		};

		if (id) {
			fetchProject();
		} else {
			setError("No project ID was provided.");
			setLoading(false);
		}
	}, [id]);

	// Image modal controls
	const openImageModal = (image) => {
		setSelectedImage(image);
		setImageModal(true);
	};

	const closeImageModal = () => {
		setImageModal(false);
		setSelectedImage(null);
	};

	// Loading state
	if (loading) {
		return (
			<div className="min-h-screen p-8 text-center">
				<h2 className="text-2xl font-semibold">Loading case study...</h2>
			</div>
		);
	}

	// Error state
	if (error) {
		return (
			<div className="min-h-screen p-8 text-center">
				<p className="text-red-600">{error}</p>
			</div>
		);
	}

	// Project not found
	if (!project) {
		return (
			<div className="min-h-screen p-8 text-center">
				<h1 className="text-2xl font-bold">Project not found</h1>
			</div>
		);
	}

	const { name, image, url, content } = project;

	return (
		<>
			<title>{`Lyanis Barreto — ${name} Project`}</title>

			<div className="mx-auto w-full max-w-[1400px]">
				<div className="p-6 md:p-8">
					{/* Header */}
					<div className="mb-6 flex items-center justify-between">
						<h1 className="text-3xl font-bold md:text-4xl">{name}</h1>
					</div>

					<hr className="mb-8" />

					{/* Project Image */}
					{image && (
						<img
							src={image}
							alt={name}
							onClick={() => openImageModal(image)}
							className="
                                mb-8
                                max-h-[500px]
                                w-full
                                cursor-pointer
                                rounded-2xl
                                object-cover
                                shadow-lg
                                transition
                                duration-300
                                hover:scale-[1.02]
                            "
						/>
					)}

					{/* Case Study Content */}
					<article
						className="
                        prose
                        prose-lg
                        max-w-none
                        prose-headings:font-bold
                        prose-headings:text-gray-900
                        prose-p:leading-8
                        prose-a:text-blue-700
                        prose-a:underline
                        prose-img:rounded-xl
                        prose-img:shadow-lg
                        prose-li:leading-7
                    "
					>
						{content ? (
							<ReactMarkdown
								remarkPlugins={[remarkGfm]}
								components={{
									img: ({ ...props }) => (
										<img
											{...props}
											className="my-8 h-auto max-w-full rounded-xl shadow-lg"
											alt={props.alt || ""}
										/>
									),

									a: ({ ...props }) => (
										<a {...props} target="_blank" rel="noreferrer" />
									),
								}}
							>
								{content}
							</ReactMarkdown>
						) : (
							<p className="text-gray-500">
								No case study content has been added yet.
							</p>
						)}
					</article>

					{/* Project URL */}
					{url && (
						<section className="mb-8 mt-12">
							<h2 className="mb-3 text-2xl font-bold">Where to View</h2>

							<a
								href={url}
								target="_blank"
								rel="noreferrer"
								className="break-all text-blue-700 underline hover:text-blue-900"
							>
								{url}
							</a>
						</section>
					)}
				</div>

				{/* Fullscreen Image */}
				{imageModal && selectedImage && (
					<div
						className="
                            fixed inset-0 z-[999]
                            flex items-center justify-center
                            bg-black/90 p-6
                        "
						onClick={closeImageModal}
					>
						<img
							src={selectedImage}
							alt={name}
							className="
                                max-h-full
                                max-w-full
                                rounded-xl
                                shadow-2xl
                            "
						/>
					</div>
				)}
			</div>
		</>
	);
};

export default Casestudy;
