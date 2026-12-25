#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const SUPPORTED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic"]);
const MAX_WIDTH = 1600;
const MAX_BYTES = 2 * 1024 * 1024;

const DEFAULT_CAPTIONS = [
  "Exhibit A for why I stayed up way too late this week.",
  "Unfairly photogenic. Zero notes.",
  "Still don't know how we're only seven days in.",
  "Easily the best plot twist of December.",
  "Time zones: 1/5 stars. This picture: 5/5.",
  "Favorite frame on the roll.",
];

const DEFAULT_SPECS = [
  { aperture: "f/2.0", shutter: "1/125s", iso: "400" },
  { aperture: "f/2.8", shutter: "1/250s", iso: "400" },
  { aperture: "f/1.4", shutter: "1/60s", iso: "400" },
  { aperture: "f/2.0", shutter: "1/500s", iso: "400" },
  { aperture: "f/2.8", shutter: "1/125s", iso: "400" },
  { aperture: "f/1.4", shutter: "1/250s", iso: "400" },
];

const sourceDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(os.homedir(), "Downloads", "christmas-photos");

const projectRoot = process.cwd();
const framesDir = path.join(projectRoot, "public", "frames");
const dataFile = path.join(projectRoot, "src", "data", "frames.ts");

function getImageWidth(filePath) {
  try {
    const out = execFileSync("sips", ["-g", "pixelWidth", filePath], {
      encoding: "utf8",
    });
    const match = out.match(/pixelWidth:\s*(\d+)/);
    return match ? Number(match[1]) : 0;
  } catch {
    return 0;
  }
}

function getImageHeight(filePath) {
  try {
    const out = execFileSync("sips", ["-g", "pixelHeight", filePath], {
      encoding: "utf8",
    });
    const match = out.match(/pixelHeight:\s*(\d+)/);
    return match ? Number(match[1]) : 0;
  } catch {
    return 0;
  }
}

function pad(num) {
  return String(num).padStart(2, "0");
}

function chooseSelectIndices(count) {
  if (count <= 0) return new Set();
  if (count <= 2) return new Set([0]);
  if (count < 6) return new Set([0, count - 1]);
  return new Set([0, 3, count - 1]);
}

function buildFramesTs(entries) {
  const unexposedStart = entries.length;
  const unexposed = [
    {
      id: `unexposed-${pad(unexposedStart + 1)}`,
      edgeCode: `${pad(unexposedStart + 1)}A`,
      tag: "NEXT",
      title: "First time we actually meet",
      status: "UNEXPOSED · RESERVATION 01",
    },
    {
      id: `unexposed-${pad(unexposedStart + 2)}`,
      edgeCode: `${pad(unexposedStart + 2)}A`,
      tag: "TBD",
      title: "Comparing book notes in person",
      status: "UNEXPOSED · RESERVATION 02",
    },
    {
      id: `unexposed-${pad(unexposedStart + 3)}`,
      edgeCode: `${pad(unexposedStart + 3)}A`,
      tag: "TBD",
      title: "Week Two (Currently Developing)",
      status: "LATENT IMAGE · DEVELOPING",
    },
  ];

  return `export interface FrameMetadata {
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

export const FRAMES: Frame[] = ${JSON.stringify(entries, null, 2)};

export const UNEXPOSED_FRAMES: UnexposedFrame[] = ${JSON.stringify(unexposed, null, 2)};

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
`;
}

if (!fs.existsSync(sourceDir)) {
  console.error(`Source folder not found: ${sourceDir}`);
  console.error("Add your photos there or pass a custom folder path as an argument.");
  process.exit(1);
}

const files = fs
  .readdirSync(sourceDir)
  .filter((name) => {
    if (name.startsWith(".")) return false;
    const ext = path.extname(name).toLowerCase();
    return SUPPORTED_EXTENSIONS.has(ext);
  })
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

if (files.length === 0) {
  console.error(`No supported image files found in: ${sourceDir}`);
  process.exit(1);
}

fs.mkdirSync(framesDir, { recursive: true });
for (const existing of fs.readdirSync(framesDir)) {
  if (/^frame-\d+\.(svg|jpg|jpeg|png|webp|heic)$/i.test(existing)) {
    fs.unlinkSync(path.join(framesDir, existing));
  }
}

const selects = chooseSelectIndices(files.length);
const entries = [];

for (let i = 0; i < files.length; i += 1) {
  const filename = files[i];
  const srcPath = path.join(sourceDir, filename);
  const stat = fs.statSync(srcPath);
  const ext = path.extname(filename).toLowerCase();
  const num = pad(i + 1);
  const width = getImageWidth(srcPath);
  const height = getImageHeight(srcPath);
  const maxDim = Math.max(width, height);
  const needsOptimize =
    ext === ".heic" || stat.size > MAX_BYTES || maxDim > MAX_WIDTH;

  const normalizedExt = ext === ".jpeg" ? ".jpg" : ext;
  const outName = needsOptimize ? `frame-${num}.jpg` : `frame-${num}${normalizedExt}`;
  const outPath = path.join(framesDir, outName);

  if (needsOptimize) {
    const args = ["-s", "format", "jpeg", "-s", "formatOptions", "84"];
    if (maxDim > MAX_WIDTH) {
      args.push("-Z", String(MAX_WIDTH));
    }
    args.push(srcPath, "--out", outPath);
    execFileSync("sips", args, { stdio: "pipe" });
    console.log(`Optimized ${filename} -> public/frames/${outName}`);
  } else {
    fs.copyFileSync(srcPath, outPath);
    console.log(`Copied    ${filename} -> public/frames/${outName}`);
  }

  const edgeCode = `${num}A`;
  const caption =
    DEFAULT_CAPTIONS[i] ?? `Frame ${edgeCode} — another keeper from Roll 01.`;
  const spec = DEFAULT_SPECS[i % DEFAULT_SPECS.length];

  entries.push({
    id: `frame-${num}`,
    edgeCode,
    src: `/frames/${outName}`,
    alt: `Roll 01, Frame ${edgeCode} — ${caption}`,
    caption,
    isSelect: selects.has(i),
    isPlaceholder: false,
    metadata: {
      stock: "PORTRA 400",
      aperture: spec.aperture,
      shutter: spec.shutter,
      iso: spec.iso,
    },
  });
}

fs.mkdirSync(path.dirname(dataFile), { recursive: true });
fs.writeFileSync(dataFile, buildFramesTs(entries), "utf8");
console.log(`\nIngested ${entries.length} photo(s) and updated src/data/frames.ts`);
