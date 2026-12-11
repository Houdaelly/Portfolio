import "./sk.css";
import { Link } from "react-router-dom";
import html from "../../assets/html.png";
import css from "../../assets/css.png";
import js from "../../assets/js.png";
import react from "../../assets/react.png";
import figma from "../../assets/figma.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Sk = () => {
  return (
    <div className="skills">
      <h2 className="section-title"> Skills </h2>
      <div className="circles">
        <div className="circle-container">
          <img src={html} alt="HTML" className="circle" />
          <span> HTML </span>
        </div>

        <div className="circle-container">
          <img src={css} alt="CSS" className="circle" />
          <span> CSS </span>
        </div>

        <div className="circle-container">
          <img src={js} alt="JavaScript" className="circle" />
          <span> JavaScript </span>
        </div>

        <div className="circle-container">
          <img src={react} alt="React" className="circle" />
          <span> React </span>
        </div>

        <div className="circle-container">
          <img src={figma} alt="Figma" className="circle" />
          <span> Figma </span>
        </div>

        <Link to="/projects" className="circle-container sel">
          <div className="circle">
            <FontAwesomeIcon icon={faArrowRight} className="arr" />
          </div>
          <span> More</span>
        </Link>
      </div>
    </div>
  );
};

export default Sk;