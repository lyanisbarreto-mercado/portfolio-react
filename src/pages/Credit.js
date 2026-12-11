/** @format */

import React from "react";

import HTMLIcon from "../images/skills/html.png";
import CSSIcon from "../images/skills/css.png";
import JSIcon from "../images/skills/java-script.png";
import ReactIcon from "../images/skills/react.png";
import GithubIcon from "../images/skills/github.webp";
import MongoDB from "../images/skills/Evergreen_Logomark.png";
import mySQL from "../images/skills/mysql.png";

import { Javascript, FiletypePhp } from "react-bootstrap-icons";

const Credit = () => {
	return (
		<>
			<title>Lyanis Barreto — Icon Credits</title>
			<main className="align-center text-center min-h-screen p-8 grid grid-rows-[auto_1fr_auto] my-0 mx-auto max-w-[300px] lg:max-w-[1000px]">
				<h1>Icon Credits</h1>

				<div>
					<h2>Favicon</h2>
					<ul className="pt-[10px] pb-[20px]">
						<li>
							<a
								href="https://www.flaticon.com/free-icons/html"
								title="html icons"
							>
								Html icons created by iconsimple - Flaticon
							</a>
						</li>
						<li>
							<a
								href="https://www.flaticon.com/free-icons/css3"
								title="css3 icons"
							>
								Css3 icons created by ZFreet - Flaticon
							</a>
						</li>
						<li>
							<a
								href="https://www.flaticon.com/free-icons/react"
								title="react icons"
							>
								React icons created by Magnific - Flaticon
							</a>
						</li>
						<li>
							<a
								href="https://www.flaticon.com/free-icons/mysql"
								title="mysql icons"
							>
								Mysql icons created by Pixel perfect - Flaticon
							</a>
						</li>
						<li>
							<a
								href="https://www.flaticon.com/free-icons/mysql"
								title="mysql icons"
							>
								Mysql icons created by iconsmind - Flaticon
							</a>
						</li>
					</ul>

					<h2>Bootstrap Icons</h2>
					<ul className="pt-[10px] pb-[20px]">
						<li>Javascript Icon on Bootstrap</li>
						<li>FiletypePHP Icon on Bootstrap</li>
					</ul>

					<h2>Other locations</h2>
					<ul className="pt-[10px] pb-[20px]">
						<li>
							<a
								href="https://brandfolder.com/mongodb/press-kit"
								title="MongoDB Press Kit"
							>
								from MongoDB's Brand Kit
                            </a>
                            
                        </li>
                        <li>
                            Figma from Figma
                        </li>
					</ul>
				</div>
			</main>
		</>
	);
};

export default Credit;
