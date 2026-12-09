/**
 * - image: a still (jpg/png).
 * - video: a clip with sound; shows a play button and loads only when played.
 * - animation: a short silent loop (MP4 instead of a GIF); plays by itself while on screen.
 */
export type MediaType = "image" | "video" | "animation";

export type MediaItem = {
  type: MediaType;
  src: string;
  /** For video/animation: a still shown before the clip loads (`name-poster.jpg`). */
  poster?: string;
  alt: string;
  caption: string;
  detail: string;
};

export type FeaturedProject = {
  id: string;
  title: string;
  tag: string;
  oneLine: string;
  heroBlurb?: string;
  /** Adds "(updated)" after the link in the hero list. */
  updated?: boolean;
  mediaSide: "start" | "end";
  summaryBullets: string[];
  summaryNote?: string;
  albumAspect?: string;
  /** Hash-scroll offset. Default `scroll-mt-24`. Smaller = land further down. */
  scrollMarginClass?: string;
  media: MediaItem[];
};

export type EntrySection = {
  heading: string;
  intro?: string;
  bullets: string[];
};

export type CompactEntry = {
  id: string;
  title: string;
  /** Short link text in the hero's "Other interests" list. Defaults to `title`. */
  heroLabel?: string;
  /** Adds "(updated)" after the link in the hero list. */
  updated?: boolean;
  tag?: string;
  mediaSide: "start" | "end";
  heroBlurb?: string;
  intro?: string;
  bullets?: string[];
  sections?: EntrySection[];
  layout?: "default" | "compact";
  albumAspect?: string;
  albumMaxHeight?: string;
  albumChrome?: "inset" | "plain";
  /** Hash-scroll offset. Default `scroll-mt-24`. Smaller = land further down. */
  scrollMarginClass?: string;
  media: MediaItem[];
};

export type EducationItem = {
  id: string;
  school: string;
  years: string;
  note: string;
  icon: string;
  iconAlt: string;
};

export type SiteContent = {
  title: string;
  email: string;
  phone?: string;
  resumePdf: string;
  aiEthicsPdf: string;
  hero: {
    name: string;
    portrait: {
      src: string;
      alt: string;
    };
  };
  education: EducationItem[];
  featured: FeaturedProject[];
  interests: CompactEntry[];
  internships: CompactEntry[];
};
