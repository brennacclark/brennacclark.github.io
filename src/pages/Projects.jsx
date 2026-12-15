import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";
import "../App.css";

const Projects = () => {
  return (
    <div className="main-content">
      <SectionHeading
        kicker="Selected work"
        title="My Projects"
        intro="Discover the work I'm proud of"
      />
      <ul className="project-grid">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Projects;
