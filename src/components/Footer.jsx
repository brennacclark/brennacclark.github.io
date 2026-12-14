import { Container, Row, Col } from "react-bootstrap";

// Emoji that are pure decoration are hidden from screen readers so the line
// reads as "Created with Curiosity, Love, Magic, and Tea".
const deco = (text) => <span aria-hidden="true">{text}</span>;

const Footer = () => {
  return (
    <footer className="site-footer bg-dark text-white mt-5">
      <Container>
        <Row>
          <Col className="text-center">
            <div className="footer-text">
              ©️ {new Date().getFullYear()} - Brenna Clark - All rights reserved
            </div>
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <div className="footer-text">
              {deco("🌿🔮✨")} Created with {deco("💡")} Curiosity,{" "}
              {deco("💜")} Love, {deco("🌟")} Magic, and {deco("☕")} Tea{" "}
              {deco("✨🔮🌿")}
            </div>
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <div className="footer-text">
              <a
                className="footer-link"
                href="https://github.com/brennacclark/brennacclark.github.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse the code on GitHub {deco("👀")}
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
