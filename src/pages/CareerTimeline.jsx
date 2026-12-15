import { useEffect, useRef, useState } from "react";
import { scroller } from "react-scroll";
import { timeline } from "../data/timeline";
import "../components/styles/Timeline.css";

// Each entry kind has one color and glyph (see DESIGN.md, "The Meaningful
// Color Rule"). The visually hidden label gives screen readers the same
// meaning that sighted visitors get from the color and icon.
const kinds = {
  work: { label: "Work", glyph: "briefcase" },
  education: { label: "Education", glyph: "graduation-cap" },
  award: { label: "Award", glyph: "trophy" },
};

const filters = [
  { id: "all", label: "Everything" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "award", label: "Awards" },
];

const canObserve = () =>
  typeof window !== "undefined" && "IntersectionObserver" in window;

// Stops fade up as they scroll into view. CSS skips the effect entirely for
// visitors who prefer reduced motion.
const useRevealOnScroll = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => !canObserve());

  useEffect(() => {
    const el = ref.current;
    if (!el || !canObserve()) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
};

const stopClass = (side, modifier, visible) =>
  [
    "journey__stop",
    `journey__stop--${side}`,
    `journey__stop--${modifier}`,
    visible && "is-visible",
  ]
    .filter(Boolean)
    .join(" ");

const JourneyStop = ({ kind, date, title, subtitle, description, side }) => {
  const [ref, visible] = useRevealOnScroll();
  const { label, glyph } = kinds[kind];

  return (
    <li ref={ref} className={stopClass(side, kind, visible)}>
      <span className="journey__marker">
        <i className={`fa-solid fa-${glyph}`} aria-hidden="true"></i>
        <span className="visually-hidden">{label}</span>
      </span>
      <article className="journey__card">
        <p className="journey__date">{date}</p>
        <h3 className="journey__title display-type">{title}</h3>
        <p className="journey__org">{subtitle}</p>
        {description.map((paragraph) => (
          <p key={paragraph} className="journey__text">
            {paragraph}
          </p>
        ))}
      </article>
    </li>
  );
};

const WhatsNext = ({ side }) => {
  const [ref, visible] = useRevealOnScroll();

  return (
    <li ref={ref} className={stopClass(side, "end", visible)}>
      <span className="journey__marker">
        <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
      </span>
      <div className="journey__card">
        <h3 className="journey__title display-type">What&apos;s next</h3>
        <p className="journey__text">
          Working on something in this space? I&apos;d be glad to hear about it.
        </p>
        <button
          type="button"
          className="pill-button pill-button--primary"
          onClick={() => scroller.scrollTo("contact", { smooth: true })}
        >
          Get in touch
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </li>
  );
};

const CareerTimeline = () => {
  const [filter, setFilter] = useState("all");
  const stops =
    filter === "all"
      ? timeline
      : timeline.filter((entry) => entry.kind === filter);

  return (
    <div className="journey-wrap">
      <div
        className="journey__filters"
        role="group"
        aria-label="Filter the timeline"
      >
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={`journey__chip journey__chip--${id}`}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {id !== "all" && (
              <span className="journey__dot" aria-hidden="true"></span>
            )}
            {label}
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Showing {stops.length} {stops.length === 1 ? "stop" : "stops"}
      </p>

      {/* Newest first, so "What's next" sits at the top, just ahead of the
          current job */}
      <ol className="journey">
        <WhatsNext side="left" />
        {stops.map((entry, i) => (
          <JourneyStop
            key={`${entry.title}-${entry.date}`}
            {...entry}
            side={i % 2 === 0 ? "right" : "left"}
          />
        ))}
      </ol>
    </div>
  );
};

export default CareerTimeline;
