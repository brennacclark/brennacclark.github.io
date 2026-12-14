import { scroller } from "react-scroll";
import "../components/styles/Home.css";

const focusAreas = [
  "Angular & TypeScript",
  "Enterprise platforms",
  "Accessibility",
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
          I am a User Experience Designer and Developer with a passion for
          creating solutions that are both enjoyable and intuitive. With a
          diverse mix of UX design, technical execution, and AV technology
          expertise, I bring over 8 years of experience to the table. I am
          comfortable at any point in the software lifecycle, from design to
          execution to maintenance, ensuring that all components and elements
          seamlessly blend with user interactions and perform optimally.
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
          src="/BrennaLogo.png"
          alt="Illustrated portrait of Brenna"
        />
      </div>
    </section>
  );
};

export default Home;
