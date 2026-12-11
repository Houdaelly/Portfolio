import React, {useState} from 'react'
import Navbar from '../../Navbar/Navbar'
import Footer from '../../Footer/footer'
import './skills.css'

const web = ["HTML", "CSS", "React", "Java Script", "Node js", "React Native", "Type Script"];
const design = ["Figma", "Git & GitHub", "VS code"];
const AI = ["Python"];
const DB = ["SQL"];

const Skills = [ 
  {id : 1, title: "Frontend Development", skills: web, description: "and interactive user interfaces, turning design into real web appilcations."},
  {id : 2, title: "Tools & Design", skills: design, description: "Creating visually appealing and user-friendly designs."}, 
  {id : 3, title: "Databases & Programming", skills: DB, description: "Designing and managing databases, and writing efficient code."},
  {id : 4, title: "Artificial Intelligence & Data", skills: AI, description: "Developing AI models and analyzing data for insights."}
];

const skills = () => {
  const[selected, setSelected] = useState(null);
  return (
    <div>
      <Navbar />
      <div className='sC'>
        <h1 className="section-title"> My Skills</h1>
        <div className="skillsContent">
        <div className="skillsTitles">
  {Skills.map(skill => (
    <div key={skill.id}>
      <h2 className="skillTitle" onClick={() => setSelected(skill.id)}>
        {skill.title}
      </h2>
      {selected === skill.id && <p className="skillText">{skill.description}</p>}
      
      <hr />
    </div>
  ))}
</div>

<div className="skillCircle">
  {selected === null && <span className="placeholder">Choose a field</span>}

  {Skills.map(skill => (
    selected === skill.id && (
      <div key={skill.id} className="skillsList">
        {skill.skills.map(one => (
          <span key={one}>{one}</span>
        ))}
      </div>
    )
  ))}
</div>
        </div>
        </div>
      <Footer />
    </div>
  )
}

export default skills
