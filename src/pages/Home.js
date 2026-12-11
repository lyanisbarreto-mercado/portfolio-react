/** @format */

import React, { useEffect, useState } from "react";
import { easeIn, motion } from "motion/react";

import AboutList from "../lists/AboutList";
import EducationList from "../lists/EducationList";
import ExperienceList from "../lists/ExperienceList";

import Profile from "../images/Knitted_Profile.jpg";
import SmallCloud from "../components/clouds/small_cloud.png";
import EducationCloud from "../components/clouds/education_cloud.png";
import Hook from "../components/Hook";

import ProjectPreview from "../components/ProjectPreview";
import { useNavigate } from "react-router";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

const Home = () => {
	const [result, setResult] = useState("");

	const navigate = useNavigate;

	const [projects, setProjects] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [active, setActive] = useState("");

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

	// Web3Forms
	const onSubmit = async (event) => {
		event.preventDefault();

		const formData = new FormData(event.target);

		formData.append("access_key", "a3c15306-43fb-42cf-93b8-497eaf9c3135");

		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			body: formData,
		});

		const data = await response.json();

		setResult(
			data.success
				? "Message Processed. Thank you for reaching out, and I will get back to you as soon as possible!"
				: "Error, please try again.",
		);
	};
	/* var aboutLinks = document.getElementsByClassName('about-links');
    var aboutDes = document.getElementsByClassName('about-des');
    
    function opentab(element, tabname){
        for( const aboutLink of aboutLinks) {
            aboutLink.classList.remove("active-link")
        }
        for( const des of aboutDes) {
            des.classList.remove("active-des")
        }
       // event.currentTarget.classList.add("active-link");
        document.getElementById(tabname).classList.add("active-des");
    }*/

	return (
		<>
			<title>Lyanis Barreto — Portfolio Home Page</title>

			<Hook />

			<motion.div
				className="page"
				initial={{ opacity: 0, y: 50 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{
					duration: 0.8,
					ease: "easeIn",
				}}
			>
				{/*ABOUT SECTION*/}

				<section className="py-20">
					<div className="grid gap-10 lg:grid-cols-5 lg:items-center pb-[80px]">
						<div className="lg:col-span-2 flex justify-center">
							<img
								src={Profile}
								alt="Profile"
								className="w-4/5 rounded-2xl shadow-lg"
							/>
						</div>

						<div className="space-y-6 lg:col-span-3 text-[16px] md:text-[18] leading-[28px]">
							<h2 className="font-bold">Who am I?</h2>
							<p>
								A current student at the University of Central Florida (UCF), I
								am learning to program while also enhancing my skills in art.
							</p>

							<p>
								I have developed many artworks—from practice, personal pleasure,
								to class projects-that have all helped me grow. I have been
								producing art since my childhood, and it is a great passion of
								mine. More recently, I have been getting into programming,
								currently learning React to produce websites — much like this
								one.
							</p>

							<p>
								I take into consideration what users notice when reviewing
								sites. They are the most important feedback one will get when
								designing a site, as they will be noting their first
								impressions. Learning to create the best first impression for a
								user is my ultimate goal!
							</p>
						</div>
					</div>
				</section>

				{/*ABOUT HEADER*/}
				<section className="about-header">
					{EducationList.map((cat, index) => {
						//cat means category
						return (
							<div key={index} className="pb-[80px]">
								<h3 className="mb-8 border-b-4 border-[#B5DFD1] pb-2 text-[26px] md:text-[34px] font-bold">
									{cat.title}
								</h3>
								{cat.items.map((item, i) => {
									return (
										<motion.div
											key={i}
											whileHover={{ rotate: 3 }}
											whileFocus={{ rotate: 3 }}
											transition={{
												duration: 0.5,
												ease: "easeInOut",
											}}
										>
											<div className="relative mx-auto w-full max-w-[1200px] ">
												<img
													src={EducationCloud}
													alt=""
													className="w-full h-auto drop-shadow-lg hidden md:block"
												/>

												<img
													src={SmallCloud}
													alt=""
													className="w-full h-auto max-h-[250px] drop-shadow-lg block md:hidden"
												/>

												<div
													className="
                                        absolute inset-0
                                        flex flex-col
                                        items-center
                                        justify-center
                                        text-center

                                        px-8
                                        sm:px-12
                                        md:px-20
                                      "
												>
													<h1 className="text-[20px] sm:text-[24px] md:text-[30px] font-bold">
														{item.college}
													</h1>

													<h2 className="mt-1 text-[16px] sm:text-[20px] md:text-[24px]">
														{item.degree}
													</h2>

													<p className="mt-5 max-w-[75%] text-[13px] sm:text-[15px] md:text-[18px] leading-relaxed">
														{item.courses}
													</p>
												</div>
											</div>
										</motion.div>
									);
								})}
							</div>
						);
					})}

					
					{AboutList.map((cat, index) => (
						<div key={cat.title || index} className="pb-[80px]">
							<h3 className="about-links">{cat.title}</h3>

							<ul className="grid grid-cols-2 gap-6 md:grid-cols-3 ">
								{cat.items.map((item, i) => {
									const SkillVisual = cat.images?.[i];

									return (
										<li key={`${cat.title}-${item}`}>
											<motion.div
												whileHover={{ scale: 1.05 }}
												className="rounded-2xl"
											>
												<div className="flex flex-col items-center justify-center rounded-2xl p-6">
													{SkillVisual &&
														(typeof SkillVisual === "string" ? (
															<img
																src={SkillVisual}
																alt=""
																className="mb-2 h-20 w-20 object-contain"
															/>
														) : (
															<SkillVisual size={60} className="mb-2" />
														))}

													<strong className="text-[20px]">{item}</strong>
												</div>
											</motion.div>
										</li>
									);
								})}
							</ul>
						</div>
					))}

					{/* TOP PROJECTS */}
					<div className="pb-[80px]">
						<h3 className="about-links mb-8 border-b-4 border-[#B5DFD1] pb-2 text-[26px] md:text-[34px] font-bold">
							Recent Projects
						</h3>

						<div className="grid gap-10 md:grid-cols-3">
							{projects.slice(0, 3, 5).map((project) => (
								<div
									className="project-button"
									key={project._id || project.title}
								>
									<ProjectPreview
										name={project.name}
										summary={project.summary}
										url={project.url}
										image={project.image}
										onOpen={() =>
											navigate(
												`/projects/case-study/${encodeURIComponent(project.title)}`,
											)
										}
									/>
								</div>
							))}
						</div>
					</div>

					{/*EXPERIENCE LIST */}
					{ExperienceList.map((cat, index) => {
						//cat means category
						return (
							<div key={index}>
								<h3 className="about-links mb-8 border-b-4 border-[#B5DFD1] pb-2 text-[26px] md:text-[34px] font-bold">
									{cat.title}
								</h3>

								{cat.items.map((item, i) => {
									return (
										<motion.div
											whileHover={{ scale: 1.015 }}
											whileFocus={{ scale: 1.015 }}
											transition={{
												duration: 0.3,
											}}
										>
											<div
												key={i}
												className="mb-6 rounded-3xl bg-[#fcfffd] p-6 mb-4 shadow-md"
											>
												<div className="mb-4 flex flex-col justify-between gap-2 md:flex-row">
													<div className="flex flex-col">
														<span className="text-[20px] md:text-[24px] font-bold">
															{item.job}
														</span>
														<span className="font-semibold text-[14px] md:text-[16px]">
															{item.company}
														</span>
													</div>
													<div className="font-semibold text-[#3C493F] text-[14px] md:text-[16px]">
														{item.dates}
													</div>
												</div>
												<ul className="ml-6 list-disc space-y-2">
													{item.bullets.map((bull, ind) => {
														return (
															<li
																key={ind}
																className="text-[14px] md:text-[16px]"
															>
																{bull}
															</li>
														);
													})}
												</ul>
											</div>
										</motion.div>
									);
								})}
							</div>
						);
					})}
				</section>

				<section>
					{/* Contact Form */}

					<div className="mt-12 w-full mt-[200px]">
						<h3 className="mb-6 text-[30px] md:text-[40px] font-bold text-center">
							Send me a message!
						</h3>

						<form
							onSubmit={onSubmit}
							className="flex flex-col items-center gap-4 md:flex-row md:flex-wrap md:items-center justify-center"
						>
							{" "}
							<div
								className="flex flex-col w-full
									md:w-1/2
									max-w-[400px]"
							>
								<label className="text-[20px]" for="name">
									Your Name
								</label>
								<input
									type="text"
									id="name"
									name="name"
									placeholder="Your Name"
									required
									className="
								form-focus
									rounded-2xl
									bg-white
									p-4
									text-[16px]
								"
								/>
							</div>
							<div
								className=" flex flex-col w-full
									md:w-1/2
									max-w-[400px]"
							>
								<label for="email" className="text-[20px]">
									Your Email
								</label>
								<input
									type="email"
									id="email"
									name="email"
									placeholder="Your Email"
									required
									className="
								form-focus
									rounded-2xl
									bg-white
									p-4
									text-[16px]
									outline-none
								"
								/>
							</div>
							<div
								className="flex flex-col w-full
									md:w-full
									max-w-[400px]
									md:max-w-[1000px]"
							>
								<label for="message" className="text-[20px]">
									Leave a Message
								</label>
								<textarea
									id="message"
									name="message"
									rows="6"
									placeholder="Your Message"
									required
									className="
								form-focus
									
									rounded-2xl
									bg-white
									p-4
									text-[16px]
									outline-none
								"
								/>
							</div>
							<button
								type="submit"
								className="
								w-full
								md:w-1/2
								mt-[20px]
								mb-[60px]
								rounded-2xl
								bg-[darkseagreen]
								px-6
								py-2
								text-[18px]
								transition
								hover:bg-[rgb(190,233,190)]
							"
							>
								Submit
							</button>
						</form>

						{result && <p className="mt-6 text-center text-[16px]">{result}</p>}
					</div>
				</section>
			</motion.div>
		</>
	);
};

export default Home;
