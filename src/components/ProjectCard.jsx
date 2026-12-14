import { Fragment } from "react";
import { Card, Badge } from "react-bootstrap";

// imageMobile (optional) replaces the image on small screens.
// imagePosition (optional) sets which part of a tall image the crop keeps.
const ProjectCard = ({
  title,
  image,
  imageMobile,
  imageAlt,
  imagePosition,
  tags,
  link,
}) => (
  <Card bg="dark" className="project-card text-white">
    <Card.Header style={{ color: "#FFB778", textAlign: "center" }}>
      <h3 className="h4">{title}</h3>
    </Card.Header>
    <picture>
      {imageMobile && (
        <source media="(max-width: 767px)" srcSet={imageMobile} />
      )}
      <img
        className="card-img-top"
        src={image}
        alt={imageAlt}
        style={imagePosition && { objectPosition: imagePosition }}
      />
    </picture>
    <Card.Body className="text-center">
      <Card.Text>
        {tags.map((tag, i) => (
          <Fragment key={tag}>
            {i > 0 && " "}
            <Badge bg="light" text="dark" className="me-2">
              {tag}
            </Badge>
          </Fragment>
        ))}
      </Card.Text>
      <Card.Text>
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="custom-link"
        >
          {link.label}
        </a>
      </Card.Text>
    </Card.Body>
  </Card>
);

export default ProjectCard;
