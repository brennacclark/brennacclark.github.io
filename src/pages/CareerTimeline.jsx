import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "font-awesome/css/font-awesome.min.css";
import { timeline } from "../data/timeline";

// Each entry kind has one color and glyph (see DESIGN.md, "The Meaningful
// Color Rule"). The visually hidden label gives screen readers the same
// meaning that sighted visitors get from the color and icon.
const makeKind = (label, glyph, colorVar) => ({
  iconStyle: { background: `var(${colorVar})` },
  icon: (
    <span className="timeline-icon">
      <i className={`fa fa-${glyph}`} aria-hidden="true"></i>
      <span className="visually-hidden">{label}</span>
    </span>
  ),
});

const timelineKind = {
  work: makeKind("Work", "briefcase", "--timeline-work-color"),
  education: makeKind("Education", "graduation-cap", "--timeline-education-color"),
  award: makeKind("Award", "trophy", "--timeline-award-color"),
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CareerTimeline = () => {
  return (
    <VerticalTimeline animate={!prefersReducedMotion()}>
      {timeline.map(({ kind, date, title, subtitle, description }) => (
        <VerticalTimelineElement
          key={`${title}-${date}`}
          className={`vertical-timeline-element--${kind}`}
          date={date}
          {...timelineKind[kind]}
        >
          <h4 className="vertical-timeline-element-title">{title}</h4>
          <h5 className="vertical-timeline-element-subtitle">{subtitle}</h5>
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </VerticalTimelineElement>
      ))}
    </VerticalTimeline>
  );
};

export default CareerTimeline;
