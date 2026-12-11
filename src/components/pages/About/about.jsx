
import "./about.css";
import laptop from "../../../assets/laptop.png";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/footer";
const education = [
  { years: "2023 – 2026", degree: "Bachelor's Degree", title: "Computer Science | isil", school: "Universite Blida 1" },
  { years: "2026 – Present", degree: "Master's Degree", title: "Computer Science | Artificial Intelligence", school: "Universite Blida 1" },
];


export default function about() {
  return (
    <main className="about">
      <Navbar />
      <section className="hero">
          <div className="purple">
            <p>Hi, Iam</p>
            <h1>Nourelhouda Kherbachi</h1>
            <p>
              I Am A Computer Science Student Specializing In Artificial Intelligence. With An Academic
              Background In Programming, Algorithms, Databases, And Software Development. My Main Areas
              Of Interest Include Artificial Intelligence, Machine Learning, And Deep Learning.
            </p>
          </div>
          <img className="laptop" src={laptop} alt="Laptop" />
      </section>

      <div className="white">
        <div className="buttons">
          <a href="#" className="button fill">HIRE ME</a>
          <a href="/cv.pdf" className="button" download>DOWNLOAD CV</a>
        </div>
        <p>
          I Am Also Interested In Web And Mobile Application Development, With Experience In HTML, CSS,
          JavaScript, React, And React Native. I Focus On Developing Functional And User-Friendly
          Applications While Expanding My Technical Skills.
        </p>
      </div>

      {/* EDUCATION */}
      <section className="education container">
        <h2>EDUCATION</h2>
        {education.map((e) => (
          <div className="card" key={e.years}>
            <div className="year">{e.years}</div>
            <div className="educationDetails">
              <p>{e.degree}</p>
              <h3>{e.title}</h3>
              <span>{e.school}</span>
            </div>
          </div>
        ))}
      </section>

      {/* GET IN TOUCH */}
      <section className="contact container">
        <h2>GET IN TOUCH</h2>
        <p className="touchText"> Got a question or an idea? Send me a message and I’ll get back to you soon.</p>
        <form className="contactForm">
          <div className="name">
          <input type="text" name="name" placeholder="Your First Name" required />
          <input type="text" name="lastName" placeholder="Your Last Name" required />
          </div>
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" required></textarea>
          <button type="submit" className="submit">Send Message</button>
        </form>
      </section>
      <Footer />
    </main>
  );
}