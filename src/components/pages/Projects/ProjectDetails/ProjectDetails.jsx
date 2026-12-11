import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../../../Navbar/Navbar";
import Footer from "../../../Footer/footer";
import projects from "../data/project.js";
import "./ProjectDetails.css";


const ProjectDetails = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [zoomed, setZoomed] = useState(null);

  if (!project) {
    return (
      <div>
        <Navbar />
        <div className="pd">
          <p>Project not found.</p>
          <Link to="/projects" className="pdBack">← Back to projects</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="pd">
  <Link to="/projects" className="pdBack">← Back to projects</Link>

  <div className={`pdLayout ${project.gallery?.length ? "" : "noGallery"}`}>
    {/* INFO BLOCK */}
    <div className="pdInfo">
      <span className="pdType" style={{ backgroundColor: project.color }}>
        {project.type}
      </span>
      <h1>{project.name}</h1>
      <p className="pdText">{project.longDescription ?? project.description}</p>

      <div className="pdTools">
        {project.tools.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>

      {project.authors && (
        <>
          <h3>Authors</h3>
          <ul>
            {project.authors.map((a) => (
              <li key={a.name}>
  <a href={a.link} target="_blank" rel="noreferrer">{a.name}</a>
  <span className="pdRole">{a.role}</span>
</li>
            ))}
          </ul>
        </>
      )}

      {(project.links?.github || project.links?.live) && (
        <div className="pdLinks">
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noreferrer">GitHub</a>
          )}
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer">Live demo</a>
          )}
        </div>
      )}
    </div>

    {/* GALLERY BLOCK */}
    {project.gallery && project.gallery.length > 0 && (
      <div className="pdGalleryWrap">
        <h3>Gallery</h3>
        <div className="pdGallery">
          {project.gallery.map((item, i) => (
  <figure className="pdFigure" key={i}>
    <img
      src={item.image}
      alt={item.text || `${project.name} screenshot ${i + 1}`}
      onClick={() => setZoomed(item.image)}
    />
    {item.text && <figcaption>{item.text}</figcaption>}
  </figure>
))}
        </div>
      </div>
    )}
  </div>
</div>
{zoomed && (
  <div className="pdLightbox" onClick={() => setZoomed(null)}>
    <img src={zoomed} alt="Zoomed screenshot" />
  </div>
)}
      <Footer />
    </div>
  );
};

export default ProjectDetails;