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
          I find it satisfying and rewarding to create an experience that helps
          the greatest number of people. I’m curious about how modern tools and
          technology, such as AI, VR and AR, will continue to integrate into
          our everyday lives.
        </p>
        <p>
          What will the future of human-tech relations look like? How can we
          create tools and experiences that adapt to the needs of the customers,
          industry, and modern society? And how can we continuously adapt in a
          responsible, ethical, and equitable way?
        </p>
        <p>
          I get to work on those questions day to day. I design AI-assisted
          development workflows in Claude Code, with agents that help with
          architecture, code review and QA, and a person reviewing every step,
          so the speed AI brings doesn&apos;t come at the cost of judgment and
          accountability. I also focus on accessibility. A product isn&apos;t
          equitable if some people can&apos;t use it.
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
