import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import "../App.css";

const Projects = () => {
  return (
    <div className="main-content">
      <div className="heroContainer text-center">
        <h1>My Projects</h1>
        <p>Discover the work I&apos;m proud of</p>
      </div>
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
