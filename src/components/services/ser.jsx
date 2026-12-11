import React from "react";
import "./ser.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

const ser = () => {
  return (
    <div className="services">
      <h2 className="section-title"> Services </h2>
      <div className="boxes">
      <div className="yellow">
        <h3> UI/UX Design</h3>
        <div className="yellowText">
          <p>
            {" "}
            Designing clean, intuitive, and visually appealing user interfaces
            with Figma.{" "}
          </p>
          <a href="#"> <FontAwesomeIcon icon={faArrowRight} className="right"/> </a>
        </div>
      </div>
      <div className="yellow">
        <h3> Web Development</h3>
        <div className="yellowText">
          <p>
            Building responsive, fast, and modern websites using HTML, CSS, JavaScript, and modern frameworks.
          </p>
          <a href="#"> <FontAwesomeIcon icon={faArrowRight} className="right"/> </a>
        </div>
      </div>
      <div className="yellow">
        <h3> mobile App Development</h3>
        <div className="yellowText">
          <p>
            Building responsive and user-friendly mobile applications for Android and iOS.
          </p>
          <a href="#"> <FontAwesomeIcon icon={faArrowRight} className="right"/> </a>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ser;
