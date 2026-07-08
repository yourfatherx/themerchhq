/**
 * Line icons drawn as inline SVG (no emoji, no icon library).
 * Each takes standard SVG props so size/stroke inherit from CSS.
 */
type IconProps = React.SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

/* Diagonal up-right arrow — the signature reference button glyph */
export const IconArrowUpRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const IconArrow = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconArrowDown = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </svg>
);

export const IconPlay = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

export const IconSearch = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const IconMenu = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

export const IconClose = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 6 18 18" />
    <path d="M18 6 6 18" />
  </svg>
);

export const IconSpark = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3v18" />
    <path d="M3 12h18" />
    <path d="m5.6 5.6 12.8 12.8" />
    <path d="m18.4 5.6-12.8 12.8" />
  </svg>
);

export const IconPhone = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 3h3l1.5 5-2 1.5a12 12 0 0 0 6 6l1.5-2 5 1.5v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const IconStar = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    {...p}
  >
    <path d="m12 2 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.8l1.2-6.6L2.5 9l6.6-.9L12 2Z" />
  </svg>
);

export const IconPlus = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconQuote = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...p}>
    <path d="M10 11H6.5A2.5 2.5 0 0 1 9 8.5V6a5 5 0 0 0-5 5v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Zm10 0h-3.5A2.5 2.5 0 0 1 19 8.5V6a5 5 0 0 0-5 5v5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Z" />
  </svg>
);

/* Service / feature glyphs */
export const IconBrand = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7l-8-4Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const IconInterface = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 4v5" />
  </svg>
);

export const IconSocial = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="6" cy="12" r="2.4" />
    <circle cx="18" cy="6" r="2.4" />
    <circle cx="18" cy="18" r="2.4" />
    <path d="m8.2 11 7.6-3.8M8.2 13l7.6 3.8" />
  </svg>
);

export const IconGrowth = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 18 10 12l3 3 7-7" />
    <path d="M15 8h5v5" />
  </svg>
);

/* Process step glyphs */
export const IconIdea = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.3 1 2.1V16h6v-.4c0-.8.4-1.5 1-2.1A6 6 0 0 0 12 3Z" />
  </svg>
);

export const IconPencil = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
    <path d="m14 6 4 4" />
  </svg>
);

export const IconCode = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
  </svg>
);

export const IconRocket = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3c3 1.5 5 4.5 5 8l-2.5 2.5h-5L7 11c0-3.5 2-6.5 5-8Z" />
    <circle cx="12" cy="9" r="1.4" />
    <path d="M9.5 15.5 7 18M14.5 15.5 17 18" />
  </svg>
);

/* Social icons for footer */
export const IconInstagram = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconX = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 4l16 16M20 4 4 20" />
  </svg>
);

export const IconLinkedin = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" />
  </svg>
);

/* Merch glyphs reused on graphic cards */
export const IconTee = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M8 3 4 6l2 3 2-1v10h8V8l2 1 2-3-4-3-2 2H10L8 3Z" />
  </svg>
);

export const IconStore = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 9h16l-1-5H5L4 9Z" />
    <path d="M5 9v10h14V9" />
    <path d="M9 19v-5h6v5" />
  </svg>
);
