export type ChurchEvent = {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  /** Overrides the displayed date when the exact day isn't set yet, e.g. "June 2027". */
  dateLabel?: string;
  time?: string;
  location: string;
  category: string;
  summary: string;
  details: string;
  /** Set once an event has taken place: lists it under "Past events" and hides the RSVP button. */
  past?: boolean;
  photos?: EventPhoto[];
  videos?: EventVideo[];
};

export type EventVideo = {
  src: string;
  poster: string;
  title: string;
  width: number;
  height: number;
};

export type EventPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Leader = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type Recording = {
  videoId: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
};
