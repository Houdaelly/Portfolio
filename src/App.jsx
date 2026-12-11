import { Routes, Route } from "react-router-dom";

import Home from "./components/pages/Home";
import Projects from "./components/pages/Projects/Projects";
import About from "./components/pages/About/about";
import Skills from "./components/pages/Skills/skills";
import ProjectDetails from "./components/pages/Projects/ProjectDetails/ProjectDetails";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<About />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/projects/:slug" element={<ProjectDetails />} />
    </Routes>
  );
};

export default App;