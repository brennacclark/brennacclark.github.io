import { useState } from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link } from "react-scroll";
import ThemeToggle from "./ThemeToggle";

// Each link has a real href, so keyboards can reach it and it still works
// without JavaScript; react-scroll takes over the click for a smooth scroll.
const Header = () => {
  const [expanded, setExpanded] = useState(false);

  const closeNav = () => {
    setExpanded(false);
  };

  return (
    <Navbar
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
      expand="lg"
      className="site-header"
    >
      <Container>
        <Navbar.Brand>
          <Link
            className="brand-text"
            to="home"
            href="#home"
            spy={true}
            smooth={true}
            onClick={closeNav}
          >
            Brenna Clark
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <i className="fa-solid fa-bars" aria-hidden="true"></i>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as="div">
              <Link
                className="nav-item"
                to="about"
            href="#about"
                spy={true}
                smooth={true}
                onClick={closeNav}
              >
                About
              </Link>
            </Nav.Link>
            <Nav.Link as="div">
              <Link
                className="nav-item"
                to="projects"
            href="#projects"
                spy={true}
                smooth={true}
                onClick={closeNav}
              >
                Projects
              </Link>
            </Nav.Link>
            <Nav.Link as="div">
              <Link
                className="nav-item"
                to="contact"
            href="#contact"
                spy={true}
                smooth={true}
                onClick={closeNav}
              >
                Contact
              </Link>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <ThemeToggle />
      </Container>
    </Navbar>
  );
};

export default Header;
