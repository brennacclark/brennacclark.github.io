import "./styles/ProjectCard.css";

// The title link covers the whole card (see ProjectCard.css), so the card is
// one big click target but still a single link for keyboards and screen
// readers.
// imageMobile (optional) replaces the image on small screens.
// imagePosition (optional) sets which part of a tall image the crop keeps.
const ProjectCard = ({
  title,
  role,
  years,
  summary,
  image,
  imageMobile,
  imageAlt,
  imagePosition,
  tags,
  link,
}) => (
  <article className="project-card">
    <picture className="project-card__media">
      {imageMobile && (
        <source media="(max-width: 767px)" srcSet={imageMobile} />
      )}
      <img
        className="project-card__image"
        src={image}
        alt={imageAlt}
        loading="lazy"
        style={imagePosition && { objectPosition: imagePosition }}
      />
    </picture>

    <div className="project-card__body">
      <p className="project-card__meta">
        {role} · {years}
      </p>
      <h3 className="project-card__title display-type">
        <a
          className="project-card__link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {title}
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="project-card__summary">{summary}</p>
      <ul className="project-card__tags" aria-label="Technologies">
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <p className="project-card__cta" aria-hidden="true">
        {link.label}
        <i className="fa-solid fa-arrow-up-right-from-square"></i>
      </p>
    </div>
  </article>
);

export default ProjectCard;
