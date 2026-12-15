import "./styles/SectionHeading.css";

// Shared heading for each section: a small kicker line, a display title and
// an optional intro sentence.
const SectionHeading = ({ kicker, title, intro, as: Tag = "h2" }) => (
  <header className="section-heading">
    {kicker && <p className="section-heading__kicker">{kicker}</p>}
    <Tag className="section-heading__title display-type">{title}</Tag>
    {intro && <p className="section-heading__intro">{intro}</p>}
  </header>
);

export default SectionHeading;
