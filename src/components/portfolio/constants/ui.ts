
import { EXPERIENCES } from "./experience";
import { EDUCATION } from "./education";
import type { TimelineEvent } from "./timelineEvent";

export const SECTION_TITLE = "My Professional Journey";

// Animation durations (in seconds)
export const ANIMATION_DURATION_DEFAULT = 0.6;
export const ANIMATION_DURATION_STAGGER = 0.2;
export const ANIMATION_DURATION_ITEM = 0.6;
export const ANIMATION_EASE = "easeOut";

// Viewport settings
export const VIEWPORT_ONCE = true;
export const VIEWPORT_AMOUNT_DEFAULT = 0.5;
export const VIEWPORT_AMOUNT_STAGGER = 0.2;

// ==========================================
// STYLE CONSTANTS
// ==========================================

export const JOURNEY_STYLES = {
  section: "py-24 text-chalk-100 sm:py-32",
  container: "container relative z-10 mx-auto px-4",
  titleWrapper: "mx-auto mb-8 max-w-4xl text-center",
  title: "font-display text-4xl font-semibold tracking-tight sm:text-5xl",
  timelineWrapper: "mx-auto max-w-4xl",
  timelineLine: "absolute left-4 top-4 h-full w-px bg-[repeating-linear-gradient(to_bottom,rgba(244,241,232,0.35)_0px,rgba(244,241,232,0.35)_5px,transparent_5px,transparent_11px)] md:left-1/2 md:-translate-x-1/2",
  card: {
    wrapper: "w-full pl-12 md:w-5/12 md:pl-0",
    base: "card-chalk rounded-sm bg-board-900 p-5 shadow-[0_10px_20px_rgba(0,0,0,0.3)]",
    period: "mb-2 font-mono text-xs font-medium uppercase tracking-wider text-chalk-yellow-500",
    title: "mb-1 text-xl font-bold text-chalk-100",
    subtitle: "mb-4 text-sm font-medium text-chalk-400",
    description: "space-y-2 text-sm text-chalk-400 list-disc pl-4",
    details: "text-sm text-chalk-400",
    cgpa: "mt-2 flex items-center gap-2 text-sm font-semibold text-chalk-100",
    cgpaHighlight: "text-chalk-yellow-500",
  },
  timelineDot: {
    wrapper: "absolute left-4 top-5 h-5 w-5 -translate-x-1/2 md:relative md:left-0 md:top-0 md:mx-4 md:flex md:w-2/12 md:translate-x-0 md:items-start md:justify-center",
    circle: "relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-board-900 ring-4 ring-chalk-yellow-500",
    icon: "h-4 w-4 text-chalk-100",
  },
} as const;

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/**
 * Parses the start of a period string ("May 2025 – Nov 2025", "September 2025 - May 2026",
 * "2024 – May 2025") into a sortable number (year * 12 + month). Parsed manually because
 * `new Date("May 2025")` is non-standard and returns Invalid Date in Safari.
 */
export const parseStartDate = (period: string): number => {
  // Split only on a dash surrounded by spaces, so hyphens inside a date ("Mid-2024") are kept.
  const start = period.split(/\s+[–—-]\s+/)[0].trim();
  const match = start.match(/^(?:([A-Za-z]+)\s+)?(\d{4})$/);
  const month = match?.[1] ? MONTHS.indexOf(match[1].slice(0, 3).toLowerCase()) : 0;
  if (!match || month === -1) {
    console.warn(`[timeline] Could not parse start date from period "${period}"; it will sort last.`);
    return 0;
  }
  return Number(match[2]) * 12 + month;
};

/**
 * Timeline events sorted by start date (newest first). Data is static, so sort once.
 */
export const SORTED_TIMELINE_EVENTS: TimelineEvent[] = [
  ...EXPERIENCES.map(item => ({ ...item, type: 'experience' as const })),
  ...EDUCATION.map(item => ({ ...item, type: 'education' as const }))
]
  .map(event => ({ event, start: parseStartDate(event.period) }))
  .sort((a, b) => b.start - a.start)
  .map(({ event }) => event);

