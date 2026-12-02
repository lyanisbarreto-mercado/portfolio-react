/** @format */

import React from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";

import ProjectList from "../lists/ProjectList";

const Casestudy = () => {
	const [imageModal, setImageModal] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);

	const openImageModal = (data) => {
		setSelectedImage(data);
		setImageModal(true);
	};

	const closeImageModal = () => {
		setImageModal(false);
		setSelectedImage(null);
	};

	const { id } = useParams();

	const project = ProjectList.find((project) => project.title === id);

	if (!project) {
		return <h1>Project not found</h1>;
	}

	const { name, image, url, why, challenge, conclusion } = project;

	return (
		<>
			<title>{`Lyanis Barreto — ${name} Project`}</title>

			<div className=" w-full max-w-[1400px] align-content-center">
				<div className="p-8">
					{/* Header */}
					<div className="mb-6 flex items-center justify-between">
						<h1 className="text-4xl font-bold">{name}</h1>
					</div>

					<hr className="mb-8" />
					{/* Image */}
					<img
						src={image}
						alt={name}
						onClick={() => openImageModal(image)}
						className="
                w-full
                max-h-[500px]
                object-cover
                cursor-pointer
                rounded-2xl
                shadow-lg
                transition
                duration-300
                hover:scale-[1.02]
                mb-5
              "
					/>

					{/* Sections */}
					<section className="mb-8">
						<h2 className="mb-2 text-2xl font-bold">Purpose</h2>
						<p className="leading-7">{why}</p>
					</section>

					<section className="mb-8">
						<h2 className="mb-2 text-2xl font-bold">Challenge</h2>
						<p className="leading-7">{challenge}</p>
					</section>

					<section className="mb-8">
						<h2 className="mb-2 text-2xl font-bold">Conclusion</h2>
						<p className="leading-7">{conclusion}</p>
					</section>

					<section className="mb-8">
						<h2 className="mb-2 text-2xl font-bold">Where to View</h2>

						<a
							href={url}
							target="_blank"
							rel="noreferrer"
							className="break-all text-blue-700 underline hover:text-blue-900"
						>
							{url}
						</a>
					</section>
				</div>
				{/* Fullscreen Image */}
				{imageModal && (
					<div
						className="
            fixed inset-0 z-[999]
            flex items-center justify-center
            bg-black/90
            p-6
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
