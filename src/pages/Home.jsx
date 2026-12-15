import { scroller } from "react-scroll";
import "../components/styles/Home.css";

// From the resume's skills section, most central first
const focusAreas = [
  "Angular & TypeScript",
  "RxJS",
  "Ionic & Capacitor",
  "Enterprise platforms",
  "Internationalization (i18n)",
  "Accessibility",
  "Testing (Vitest, Jest, Cypress)",
  "UX design",
  "AI-assisted development",
];

const scrollTo = (section) => () =>
  scroller.scrollTo(section, { smooth: true });

const Home = () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="hero__kicker">Front-end software engineer</p>
        <h1 id="hero-title" className="hero__title display-type">
          Hey, I&apos;m Brenna!
        </h1>

        <ul className="hero__tags" aria-label="Focus areas">
          {focusAreas.map((area) => (
            <li key={area} className="tag">
              {area}
            </li>
          ))}
        </ul>

        <p className="hero__bio">
          I&apos;m a front-end software engineer with 11 years of software
          experience, specializing in Angular and TypeScript for multi-tenant
          web and mobile applications. I&apos;m experienced in framework
          migrations, internationalization, accessibility and AI-assisted
          development with Claude Code. My background includes eight years at
          IBM in software development, quality engineering and technical
          documentation.
        </p>

        <div className="hero__actions">
          <button
            type="button"
            className="pill-button pill-button--primary"
            onClick={scrollTo("contact")}
          >
            Get in touch
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className="pill-button pill-button--ghost"
            onClick={scrollTo("about")}
          >
            About me
          </button>
        </div>
      </div>

      <div className="hero__portrait">
        <div className="hero__glow" aria-hidden="true"></div>
        <div className="hero__ring" aria-hidden="true"></div>
        <img
          className="hero__image"
          src="/BrennaLogo.webp"
          width="864"
          height="936"
          alt="Illustrated portrait of Brenna"
        />
      </div>
    </section>
  );
};

export default Home;
