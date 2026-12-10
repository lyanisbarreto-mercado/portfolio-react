/** @format */

import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import { motion } from "motion/react";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Casestudy from "./pages/Casestudy";

import ProjectAdmin from "./components/admin/ProjectsAdmin";
import ProjectDetailsAdmin from "./components/admin/ProjectDetailsAdmin";
import CreateNewProject from "./components/admin/CreateNewProject";

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";

function App() {
	return (
		<div>
			<BrowserRouter>
				<Nav />
				<Routes>
					<Route path="portfolio-react/" element={<Home />} />
					<Route path="portfolio-react/projects" element={<Projects />} />
					<Route path="portfolio-react/contact" element={<Contact />} />
					<Route
						path="portfolio-react/projects/case-study/:id"
						element={<Casestudy />}
					/>

					{/*Admin Pages*/}
					<Route path="portfolio-react/admin" element={<ProjectAdmin />} />
					<Route
						path="portfolio-react/admin/projects/:id"
						element={<ProjectDetailsAdmin />}
					/>
					<Route
						path="portfolio-react/admin/projects/new"
						element={<CreateNewProject />}
					/>
					<Route
						path="portfolio-react/admin/projects/:id"
						element={<ProjectDetailsAdmin />}
					/>
					<Route
						path="portfolio-react/admin/projects/new"
						element={<CreateNewProject />}
					/>
				</Routes>

				<Footer />
			</BrowserRouter>
		</div>
	);
}

export default App;
