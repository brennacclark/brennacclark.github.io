import { Container, Row, Col } from "react-bootstrap";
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
      <Container className="my-5 ">
        <Row className="justify-content-center">
          {projects.map((project) => (
            <Col key={project.title} xs={12} md={5} className="mb-4">
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Projects;
