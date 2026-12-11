import "./footer.css";
import React from "react";
import logo from "../../assets/logo1.png";

const Footer = () => {
  return (
    <div className="footer">
      <hr className="firsthr" />
      <div className="parts">
        <div className="partie1">
          <img src={logo} alt="Logo" />
          <p> Thank you for visiting my portfolio </p>
        </div>

        <div className="partie2">
          <h3> Contact Us </h3>

          <div className="num">
            <a href="tel:+213558251022">
              <i className="fa-solid fa-phone"></i>
              <span> 0558251022</span>
            </a>
          </div>

          <div className="email">
            <a href="mailto:kherbachihouda@gmail.com">
              <i className="fa-solid fa-envelope"></i>
              <span> kherbachihouda@gmail.com</span>
            </a>
          </div>

          <div className="footerIcons">
            <a
              href="https://www.linkedin.com/in/YOUR-USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://github.com/YOUR-USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-square-github"></i>
            </a>
            <a
              href="https://www.instagram.com/YOUR-USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-square-instagram"></i>
            </a>
          </div>
        </div>
      </div>

      <hr />
      <p className="reserved">© 2026 Nouchi. All rights reserved.</p>
    </div>
  );
};

export default Footer;