import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import styled from "styled-components";

// Styled component for the footer container (background comes from bg-dark)
const FooterContainer = styled.footer`
  width: 100%;
  z-index: 1030;
`;

// Styled component for the text within the footer.
// rem (not vh) so the text follows the visitor's zoom and font-size settings.
const FooterText = styled.div`
  font-size: 0.875rem;
  padding: 10px;
  color: var(--footer-text-color);
`;

// Footer link: same muted tone at rest, brightens and underlines on hover,
// with a visible focus ring for keyboard visitors.
const FooterLink = styled.a`
  color: var(--footer-text-color);
  text-decoration: underline;
  text-underline-offset: 0.2em;

  &:hover {
    color: var(--footer-link-hover-color);
  }

  &:focus-visible {
    outline: 2px solid var(--footer-link-hover-color);
    outline-offset: 2px;
    border-radius: 2px;
  }
`;

// Emoji that are pure decoration are hidden from screen readers so the line
// reads as "Created with Curiosity, Love, Magic, and Tea".
const deco = (text) => <span aria-hidden="true">{text}</span>;

const Footer = () => {
  return (
    <FooterContainer className="bg-dark text-white mt-5">
      <Container>
        <Row>
          <Col className="text-center">
            <FooterText>
              ©️ {new Date().getFullYear()} - Brenna Clark - All rights reserved
            </FooterText>
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <FooterText>
              {deco("🌿🔮✨")} Created with {deco("💡")} Curiosity,{" "}
              {deco("💜")} Love, {deco("🌟")} Magic, and {deco("☕")} Tea{" "}
              {deco("✨🔮🌿")}
            </FooterText>
          </Col>
        </Row>
        <Row>
          <Col className="text-center">
            <FooterText>
              <FooterLink
                href="https://github.com/brennacclark/brennacclark.github.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Browse the code on GitHub {deco("👀")}
              </FooterLink>
            </FooterText>
          </Col>
        </Row>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
