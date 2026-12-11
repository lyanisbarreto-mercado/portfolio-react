/** @format */

import React from "react";
import { motion } from "motion/react";

const FALLBACK_IMAGE = "/images/placeholder.jpg";

const ProjectPreview = ({ name, summary, url, image, onOpen }) => {
	const handleImageError = (event) => {
		event.currentTarget.onerror = null;
		event.currentTarget.src = FALLBACK_IMAGE;
	};

	return (
		<motion.div
			whileHover={{ scale: 1.015 }}
			transition={{ duration: 0.3 }}
			className="h-full"
		>
			<div
				className="
          flex h-[570px] max-w-[500px] flex-col
          overflow-hidden rounded-2xl
          bg-[#fcfffd] shadow-lg
        "
			>
				{/* Project Image */}
				<img
					src={image || FALLBACK_IMAGE}
					alt={name || "Project image"}
					onError={handleImageError}
					className="h-64 w-full bg-gray-100 object-cover"
				/>

				{/* Project Content */}
				<div className="flex flex-1 flex-col p-6">
					<h1 className="mb-3 text-[24px] font-bold md:text-[30px]">{name}</h1>

					<p className="mb-6 flex-1 text-[16px] leading-[28px]">{summary}</p>

					<div className="flex justify-between">
						<button
							type="button"
							onClick={onOpen}
							className="
                mt-auto w-fit rounded-lg
                bg-white/25 px-4 py-2
                text-[16px] font-semibold
                transition duration-300
                hover:bg-white/40
              "
						>
							Full Description
						</button>

						{url && (
							<a
								href={url}
								target="_blank"
								rel="noreferrer"
								onClick={(event) => event.stopPropagation()}
								className="
                  mt-auto w-fit rounded-lg
                  bg-white/25 px-4 py-2
                  text-[16px] font-semibold
                  transition duration-300
                  hover:bg-white/40
                "
							>
								View Project →
							</a>
						)}
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default ProjectPreview;
