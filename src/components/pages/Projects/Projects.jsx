import React, { useState } from "react";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/footer";
import "./Projects.css";
import projects from "./data/project.js";
import { Link } from "react-router-dom";

const tabs = ["All", "UI/UX Design", "Websites", "Mobile Applications", "Artificial Intelligence"];

const Projects = () => {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  let shown = projects;

  if (active === "UI/UX Design") {
    shown = projects.filter((p) => p.type === "design");
  }
  if (active === "Websites") {
    shown = projects.filter((p) => p.type === "website");
  }
  if (active === "Mobile Applications") {
    shown = projects.filter((p) => p.type === "app");
  }

  if (active === "Artificial Intelligence") {
    shown = projects.filter((p) => p.type === "ai");
  }

  shown = shown.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <div className="pC">
        <div className="heroProject">
          <h1 className="section-title">Projects</h1>
          <p className="def">
            A selection of projects showcasing my experience in UI/UX design,
            web development, and mobile application development
          </p>
          <div className="search">
            <input
              type="search"
              className="searchBar"
              placeholder="search for a project"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="searchBtn">Search</button>
          </div>
        </div>

        <div className="selectionBar">
          {tabs.map((tab) => (
            <span
              key={tab}
              className={active === tab ? "active" : ""}
              onClick={() => setActive(tab)}
            >
              {tab}
            </span>
          ))}
        </div>

        <div className="all">
          {shown.length === 0 && <p>No projects found.</p>}

      {shown.map((project) => (
  <Link
    to={`/projects/${project.slug}`}
    className="projectCard"
    key={project.slug}
  >
    <img src={project.image} alt={project.name} />
    <span style={{ backgroundColor: project.color, color: "#3c3c3c" }}>
      {project.type}
    </span>
    <h4>{project.name}</h4>
    <p>{project.description}</p>
    <div className="tools">
      {project.tools.map((tool) => (
        <span key={tool}>{tool}</span>
      ))}
    </div>
  </Link>
))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Projects;