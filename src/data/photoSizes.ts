/** Physical photo sizes used by the passport photo maker and the print sheet builder. */
export interface PhotoSize {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
  /** Fraction of the frame height the head should occupy, from official guidance. */
  headHeight?: number;
  note?: string;
}

export const PHOTO_SIZES: PhotoSize[] = [
  {
    id: "in-35x45",
    label: "India passport / exam — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.75,
    note: "The standard Indian passport-size photo, also used by SSC, RRB and most state exams.",
  },
  {
    id: "in-seva-630x810",
    label: "Passport Seva upload — 630 × 810 px",
    widthMm: 53.34,
    heightMm: 68.58,
    headHeight: 0.8,
    note: "Passport Seva validates 630 × 810 pixels exactly, under 250 KB.",
  },
  {
    id: "us-2x2",
    label: "US visa / passport — 2 × 2 inch",
    widthMm: 50.8,
    heightMm: 50.8,
    headHeight: 0.65,
    note: "Head must measure between 25 mm and 35 mm from chin to crown.",
  },
  {
    id: "uk-35x45",
    label: "UK passport / visa — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.71,
    note: "UKVI wants the head 29–34 mm from chin to crown.",
  },
  {
    id: "schengen-35x45",
    label: "Schengen visa — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.75,
    note: "Requirements vary slightly by embassy and VFS centre — check yours.",
  },
  {
    id: "ca-50x70",
    label: "Canada passport / visa — 50 × 70 mm",
    widthMm: 50,
    heightMm: 70,
    headHeight: 0.44,
    note: "Canada measures the head at 31–36 mm on a 70 mm tall photo.",
  },
  {
    id: "cn-33x48",
    label: "China visa — 33 × 48 mm",
    widthMm: 33,
    heightMm: 48,
    headHeight: 0.7,
  },
  {
    id: "au-35x45",
    label: "Australia passport / visa — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.73,
  },
  {
    id: "jp-35x45",
    label: "Japan visa — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.75,
  },
  {
    id: "de-35x45",
    label: "Germany / EU ID — 35 × 45 mm",
    widthMm: 35,
    heightMm: 45,
    headHeight: 0.75,
  },
  {
    id: "stamp-22x27",
    label: "Stamp size — 22 × 27 mm",
    widthMm: 22,
    heightMm: 27,
    headHeight: 0.75,
    note: "Used on school, college and some employment forms.",
  },
  {
    id: "in-25x35",
    label: "Small passport — 25 × 35 mm",
    widthMm: 25,
    heightMm: 35,
    headHeight: 0.75,
  },
  {
    id: "postcard-102x152",
    label: 'Postcard — 4" × 6" (102 × 152 mm)',
    widthMm: 102,
    heightMm: 152,
  },
];

export function getPhotoSize(id: string): PhotoSize | undefined {
  return PHOTO_SIZES.find((size) => size.id === id);
}

/** Paper sizes offered for printable sheets. */
export interface PaperSize {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
}

export const PAPER_SIZES: PaperSize[] = [
  { id: "4x6", label: '4" × 6" photo paper', widthMm: 101.6, heightMm: 152.4 },
  { id: "5x7", label: '5" × 7" photo paper', widthMm: 127, heightMm: 177.8 },
  { id: "6x8", label: '6" × 8" photo paper', widthMm: 152.4, heightMm: 203.2 },
  { id: "a4", label: "A4 (210 × 297 mm)", widthMm: 210, heightMm: 297 },
  { id: "a5", label: "A5 (148 × 210 mm)", widthMm: 148, heightMm: 210 },
  { id: "letter", label: 'Letter (8.5" × 11")', widthMm: 215.9, heightMm: 279.4 },
];

export function getPaperSize(id: string): PaperSize | undefined {
  return PAPER_SIZES.find((paper) => paper.id === id);
}
