import "font-awesome/css/font-awesome.min.css";

const RESUME_PDF = "/BrennaClark_Resume_2026.pdf";

const Contact = () => {
  return (
    <div className="main-content">
      {/* Hero Container */}
      <div
        className="heroContainer text-center"
        style={{ marginBottom: "-5vh" }}
      >
        <h1>Contact Me</h1>
        <p>Let&apos;s get in touch.</p>
      </div>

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
                className="fa fa-envelope"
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
                className="fa fa-linkedin"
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
                className="fa fa-github"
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
          className="custom-link"
          style={{ fontSize: "1.25rem" }}
        >
          View my resume
        </a>
        <a href={RESUME_PDF} download aria-label="Download resume PDF">
          <i
            className="fa fa-download"
            style={{ fontSize: "48px", margin: "0 15px" }}
          ></i>
        </a>
      </div>

    </div>
  );
};

export default Contact;