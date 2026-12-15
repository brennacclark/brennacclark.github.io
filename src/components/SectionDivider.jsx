// A short hand-drawn wave between sections. Decorative, so hidden from
// assistive tech; its color comes from --divider-color so it follows the theme.
const SectionDivider = () => (
  <svg
    className="section-divider"
    viewBox="0 0 120 16"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M3 8 Q 12 1 21 8 T 39 8 T 57 8 T 75 8 T 93 8 T 111 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export default SectionDivider;
