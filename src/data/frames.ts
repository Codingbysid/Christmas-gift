export interface FrameMetadata {
  stock: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface Frame {
  id: string;
  edgeCode: string;
  src: string;
  alt: string;
  caption: string;
  isSelect: boolean;
  isPlaceholder: boolean;
  metadata: FrameMetadata;
}

export interface UnexposedFrame {
  id: string;
  edgeCode: string;
  tag: string;
  title: string;
  status: string;
}

export const SITE_META = {
  title: "The Great Perhaps",
  recipient: "Savannah",
  roll: "ROLL 01",
  date: "DEC 25, 2026",
  daysTalking: "07",
  stock: "PORTRA 400 — THE GREAT PERHAPS",
  subtitle: "Contact Sheet No. 01 — Curated for Savannah",
} as const;

export const FRAMES: Frame[] = [
  {
    id: "frame-01",
    edgeCode: "01A",
    src: "/frames/frame-01.webp",
    alt: "Roll 01, Frame 01A — Exhibit A for why I stayed up way too late this week.",
    caption: "Exhibit A for why I stayed up way too late this week.",
    isSelect: true,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/2.0",
      shutter: "1/125s",
      iso: "400",
    },
  },
  {
    id: "frame-02",
    edgeCode: "02A",
    src: "/frames/frame-02.webp",
    alt: "Roll 01, Frame 02A — Unfairly photogenic. Zero notes.",
    caption: "Unfairly photogenic. Zero notes.",
    isSelect: false,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/2.8",
      shutter: "1/250s",
      iso: "400",
    },
  },
  {
    id: "frame-03",
    edgeCode: "03A",
    src: "/frames/frame-03.webp",
    alt: "Roll 01, Frame 03A — Still don't know how we're only seven days in.",
    caption: "Still don't know how we're only seven days in.",
    isSelect: false,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/1.4",
      shutter: "1/60s",
      iso: "400",
    },
  },
  {
    id: "frame-04",
    edgeCode: "04A",
    src: "/frames/frame-04.webp",
    alt: "Roll 01, Frame 04A — Easily the best plot twist of December.",
    caption: "Easily the best plot twist of December.",
    isSelect: true,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/2.0",
      shutter: "1/500s",
      iso: "400",
    },
  },
  {
    id: "frame-05",
    edgeCode: "05A",
    src: "/frames/frame-05.webp",
    alt: "Roll 01, Frame 05A — Time zones: 1/5 stars. This picture: 5/5.",
    caption: "Time zones: 1/5 stars. This picture: 5/5.",
    isSelect: false,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/2.8",
      shutter: "1/125s",
      iso: "400",
    },
  },
  {
    id: "frame-06",
    edgeCode: "06A",
    src: "/frames/frame-06.webp",
    alt: "Roll 01, Frame 06A — Favorite frame on the roll.",
    caption: "Favorite frame on the roll.",
    isSelect: true,
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: "f/1.4",
      shutter: "1/250s",
      iso: "400",
    },
  },
];

export const UNEXPOSED_FRAMES: UnexposedFrame[] = [
  {
    id: "unexposed-07",
    edgeCode: "07A",
    tag: "NEXT",
    title: "First time we actually meet",
    status: "UNEXPOSED · RESERVATION 01",
  },
  {
    id: "unexposed-08",
    edgeCode: "08A",
    tag: "TBD",
    title: "Comparing book notes in person",
    status: "UNEXPOSED · RESERVATION 02",
  },
  {
    id: "unexposed-09",
    edgeCode: "09A",
    tag: "TBD",
    title: "Week Two (Currently Developing)",
    status: "LATENT IMAGE · DEVELOPING",
  },
];

export const CHRISTMAS_NOTE = {
  stamp: "DEC 25 // NOTE 01",
  ref: "LAB REF: ROLL-01 / SAVANNAH",
  stock: "ARCHIVAL FIBER BASE",
  salutation: "For Savannah,",
  paragraphs: [
    "I know we’re only seven days into this, which in *Looking for Alaska* terms means we’re still firmly in the early pages—way before any big plot twists, mostly just figuring out how much time zones are going to test our sleep schedules.",
    "Still, talking to you this past week has easily been the best surprise of my December. Since you’ve trusted me with a ridiculous amount of great photos already, I figured they deserved better than sitting buried in a chat history—so I put together Roll 01.",
    "Here’s to a really good Christmas, a lot more late-night conversations, and whatever is waiting in the rest of those unexposed frames. Consider this my formal vote in favor of going to seek a Great Perhaps.",
  ],
  signOff: "from ur love",
  signature: "Siddharth",
} as const;
