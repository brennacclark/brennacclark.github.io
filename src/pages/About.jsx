import "../App.css";
import SectionHeading from "../components/SectionHeading";
import CareerTimeline from "./CareerTimeline";

const About = () => {
  return (
    <section className="main-content about-content">
      <SectionHeading kicker="About" title="Nice to meet you" />
      <div className="about-intro">
        <p>
          I’m Brenna - thanks for stopping by my page. I’m a software developer,
          Rhode Islander, animal lover, gamer, and most importantly - human!
        </p>
        <p>
          What I like building most is the part of a product where someone
          signs up for the first time: onboarding flows, multi-step
          questionnaires and account creation. I care about those screens
          working for everyone, in every language a client supports, and with
          a keyboard or screen reader as well as a mouse.
        </p>
        <p>
          Lately I&apos;ve also been designing AI-assisted workflows in Claude
          Code, where agents help with architecture, code review and QA and a
          person reviews every step. Away from the keyboard you&apos;ll find me
          at pinball tournaments, volunteering at local events, or hanging out
          with my cat, Pretzel.
        </p>
        {/* <h3 className="mt-5 mb-4">My Skills</h3>
            <p>
              I specialize in user experience, software quality, with 8+ years
              of experience as a software development generalist.
            </p>

            <p>
              I started my journey in the world of quality assurance and test
              automation. I gained experience in performance and devops shipping
              continuous software. In recent years, I've had a focus on
              technical writing and knowledge engineering.
            </p>
            <p>
              I have always been interested in how we, as humans, interact with
              technology, the effect on its users, and society as a whole. While
              at IBM, I found that some of the most rewarding work I
              accomplished was helping design and implement internal tools to
              enhance the usability and productivity of my coworkers. I enjoyed
              making their lives easier and appreciated I was able to see the
              direct results. I wanted to take that motivation and use it to
              enhance my existing software skills.
            </p> */}
      </div>
      <SectionHeading
        kicker="Experience"
        title="My Journey"
        intro="From quality engineering at IBM to front-end engineering for enterprise financial platforms."
      />
      <CareerTimeline />
    </section>
  );
};

export default About;
