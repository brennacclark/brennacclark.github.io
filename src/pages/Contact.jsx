import { Fragment } from "react";
import SectionHeading from "../components/SectionHeading";
import "../components/styles/Contact.css";

const RESUME_PDF = "/BrennaClark_Resume_2026.pdf";

const channels = [
  {
    label: "Email",
    detail: "brennacclark@gmail.com",
    href: "mailto:brennacclark@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  {
    label: "LinkedIn",
    detail: "in/brennacclark",
    href: "https://www.linkedin.com/in/brennacclark/",
    icon: "fa-brands fa-linkedin-in",
    external: true,
  },
  {
    label: "GitHub",
    detail: "@brennacclark",
    href: "https://github.com/brennacclark",
    icon: "fa-brands fa-github",
    external: true,
  },
];

const Contact = () => {
  return (
    <div className="main-content">
      <SectionHeading
        kicker="Contact"
        title="Contact Me"
        intro="Let's get in touch."
      />

      <div className="contact">
        <ul className="contact__channels">
          {channels.map(({ label, detail, href, icon, external }) => (
            <li key={label}>
              <a
                className="contact-card"
                href={href}
                {...(external && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <i className={icon}></i>
                </span>
                <span className="contact-card__text">
                  <span className="contact-card__label">{label}</span>
                  <span className="contact-card__detail">
                    {detail.split("@").map((part, i) => (
                      <Fragment key={i}>
                        {i > 0 && (
                          <>
                            @<wbr />
                          </>
                        )}
                        {part}
                      </Fragment>
                    ))}
                  </span>
                </span>
                {external && (
                  <span className="visually-hidden"> (opens in a new tab)</span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="contact__resume">
          <div>
            <p className="contact__resume-title display-type">Resume</p>
            <p className="contact__resume-detail">PDF, updated 2026</p>
          </div>
          <div className="contact__resume-actions">
            <a
              className="pill-button pill-button--ghost"
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
            >
              View resume
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a
              className="pill-button pill-button--primary"
              href={RESUME_PDF}
              download
            >
              <i className="fa-solid fa-download" aria-hidden="true"></i>
              Download resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
