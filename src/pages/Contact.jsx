
import SectionHeading from "../components/SectionHeading";

const RESUME_PDF = "/BrennaClark_Resume_2026.pdf";

const Contact = () => {
  return (
    <div className="main-content">
      <SectionHeading
        kicker="Contact"
        title="Contact Me"
        intro="Let's get in touch."
      />

      {/* Body Container */}
      <div
        className="contactBody"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Contact Links */}
        <div
          className="contactLinkContainer"
          style={{
            paddingTop: "10vh",
            marginBottom: "10vh",
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <div>
            {/* Email */}
            <a href="mailto:brennacclark@gmail.com" title="Email" aria-label="Email">
              <i
                className="fa-solid fa-envelope"
                style={{ fontSize: "48px", margin: "0 15px" }}
              ></i>
            </a>
          </div>
          <div>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/brennacclark/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <i
                className="fa-brands fa-linkedin-in"
                style={{ fontSize: "48px", margin: "0 15px" }}
              ></i>
            </a>
          </div>
          <div>
            {/* GitHub */}
            <a
              href="https://github.com/brennacclark"
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
            >
              <i
                className="fa-brands fa-github"
                style={{ fontSize: "48px", margin: "0 15px" }}
              ></i>
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          margin: "1vw",
        }}
      >
        <a
          href={RESUME_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="resume-link"
        >
          View my resume
        </a>
        <a href={RESUME_PDF} download aria-label="Download resume PDF">
          <i
            className="fa-solid fa-download"
            style={{ fontSize: "48px", margin: "0 15px" }}
          ></i>
        </a>
      </div>

    </div>
  );
};

export default Contact;