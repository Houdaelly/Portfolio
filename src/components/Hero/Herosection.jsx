import "./Herosection.css";
import { Link } from "react-router-dom";
import girl from "../../assets/girl.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Herosection = () => {
  return (
    <div className="content">
      <div className="box1">
        <div className="social">
          <a href="mailto:you@example.com" aria-label="Email">
            <FontAwesomeIcon icon={faEnvelope} />
          </a>
          <a href="https://github.com/yourname" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://instagram.com/yourname" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a href="https://linkedin.com/in/yourname" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </div>

        <div className="details">
          <Link to="/about">more details</Link>
          <Link to="/about" aria-label="More details">
            <FontAwesomeIcon icon={faArrowRight} className="rightArrow" />
          </Link>
        </div>
      </div>

      <div className="box2">
        <img src={girl} alt="Hero" className="girl" />
        <div className="text">
          <h1 className="heroHeading">
            Hello! <br /> I am nouchi
          </h1>
          <p className="heroParagraph">
            I design and develop clean, responsive, and interactive websites
            using modern technologies and best design practices.
          </p>
          <div className="buttons">
            <Link to="/skills" className="btn skillsBtn">View Skills</Link>
            <Link to="/projects" className="btn projectBtn">View Projects</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Herosection;