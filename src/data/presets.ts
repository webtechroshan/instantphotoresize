export type DocType = "photo" | "signature" | "thumb";

export interface DocSpec {
  widthPx: number;
  heightPx: number;
  minKb?: number;
  maxKb: number;
  format: "jpeg" | "png";
  bgColor?: string;
  dpi?: number;
  notes?: string;
}

export interface Exam {
  slug: string;
  name: string;
  shortName: string;
  authority: string;
  category: "ssc" | "railway" | "banking" | "upsc" | "state" | "education" | "identity" | "visa";
  aliases: string[];
  sourceUrl?: string;
  lastVerified: string;
  specs: Partial<Record<DocType, DocSpec>>;
}

const jpg = "jpeg" as const;

export const EXAMS: Exam[] = [
  {
    slug: "ssc-cgl",
    name: "SSC CGL (Combined Graduate Level)",
    shortName: "SSC CGL",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc cgl photo size", "ssc cgl signature size"],
    sourceUrl: "https://ssc.nic.in/SSCFileServer/PortalManagement/UploadedFiles/Instructions_CGLE_17092022.pdf",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm. Recent colour photo, light background, no cap or spectacles." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm. Black or blue ink on white paper, filling at least 75% of the frame." },
    },
  },
  {
    slug: "ssc-chsl",
    name: "SSC CHSL (Combined Higher Secondary Level)",
    shortName: "SSC CHSL",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc chsl photo size"],
    sourceUrl: "https://ssc.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm." },
    },
  },
  {
    slug: "ssc-gd-constable",
    name: "SSC GD Constable",
    shortName: "SSC GD",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc gd photo size", "ssc gd constable signature size"],
    sourceUrl: "https://ssc.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm." },
    },
  },
  {
    slug: "ssc-mts",
    name: "SSC MTS (Multi Tasking Staff)",
    shortName: "SSC MTS",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc mts photo size"],
    sourceUrl: "https://ssc.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm." },
    },
  },
  {
    slug: "ssc-je",
    name: "SSC JE (Junior Engineer)",
    shortName: "SSC JE",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc je photo size"],
    sourceUrl: "https://ssc.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm." },
    },
  },
  {
    slug: "ssc-stenographer",
    name: "SSC Stenographer",
    shortName: "SSC Steno",
    authority: "Staff Selection Commission",
    category: "ssc",
    aliases: ["ssc stenographer photo size"],
    sourceUrl: "https://ssc.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 3.5 cm x 4.5 cm." },
      signature: { widthPx: 315, heightPx: 157, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "SSC specifies about 4.0 cm x 2.0 cm." },
    },
  },
  {
    slug: "rrb-ntpc",
    name: "RRB NTPC (Non-Technical Popular Categories)",
    shortName: "RRB NTPC",
    authority: "Railway Recruitment Board",
    category: "railway",
    aliases: ["rrb ntpc photo size", "rrb ntpc signature size in kb"],
    sourceUrl: "https://indianrailways.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", notes: "Colour photo not older than 3 months, 35mm x 45mm." },
      signature: { widthPx: 591, heightPx: 236, minKb: 10, maxKb: 40, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters." },
    },
  },
  {
    slug: "rrb-group-d",
    name: "RRB Group D (Level 1)",
    shortName: "RRB Group D",
    authority: "Railway Recruitment Board",
    category: "railway",
    aliases: ["rrb group d photo size"],
    sourceUrl: "https://indianrailways.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months." },
      signature: { widthPx: 591, heightPx: 236, minKb: 10, maxKb: 40, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters." },
    },
  },
  {
    slug: "rrb-alp",
    name: "RRB ALP (Assistant Loco Pilot)",
    shortName: "RRB ALP",
    authority: "Railway Recruitment Board",
    category: "railway",
    aliases: ["rrb alp photo size"],
    sourceUrl: "https://indianrailways.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months." },
      signature: { widthPx: 591, heightPx: 236, minKb: 10, maxKb: 40, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters." },
    },
  },
  {
    slug: "rrb-je",
    name: "RRB JE (Junior Engineer)",
    shortName: "RRB JE",
    authority: "Railway Recruitment Board",
    category: "railway",
    aliases: ["rrb je photo size"],
    sourceUrl: "https://indianrailways.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months." },
      signature: { widthPx: 591, heightPx: 236, minKb: 10, maxKb: 40, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters." },
    },
  },
  {
    slug: "ibps-po",
    name: "IBPS PO (Probationary Officer)",
    shortName: "IBPS PO",
    authority: "Institute of Banking Personnel Selection",
    category: "banking",
    aliases: ["ibps po photo size", "ibps signature size"],
    sourceUrl: "https://www.ibps.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      thumb: { widthPx: 240, heightPx: 240, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", notes: "Left thumb impression in black or blue ink on white paper." },
    },
  },
  {
    slug: "ibps-clerk",
    name: "IBPS Clerk",
    shortName: "IBPS Clerk",
    authority: "Institute of Banking Personnel Selection",
    category: "banking",
    aliases: ["ibps clerk photo size"],
    sourceUrl: "https://www.ibps.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      thumb: { widthPx: 240, heightPx: 240, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "ibps-rrb",
    name: "IBPS RRB (Regional Rural Banks)",
    shortName: "IBPS RRB",
    authority: "Institute of Banking Personnel Selection",
    category: "banking",
    aliases: ["ibps rrb photo size"],
    sourceUrl: "https://www.ibps.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      thumb: { widthPx: 240, heightPx: 240, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "sbi-po",
    name: "SBI PO (Probationary Officer)",
    shortName: "SBI PO",
    authority: "State Bank of India",
    category: "banking",
    aliases: ["sbi po photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      thumb: { widthPx: 240, heightPx: 240, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "sbi-clerk",
    name: "SBI Clerk (Junior Associate)",
    shortName: "SBI Clerk",
    authority: "State Bank of India",
    category: "banking",
    aliases: ["sbi clerk photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      thumb: { widthPx: 240, heightPx: 240, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "rbi-grade-b",
    name: "RBI Grade B Officer",
    shortName: "RBI Grade B",
    authority: "Reserve Bank of India",
    category: "banking",
    aliases: ["rbi grade b photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "upsc-civil-services",
    name: "UPSC Civil Services (IAS/IPS)",
    shortName: "UPSC CSE",
    authority: "Union Public Service Commission",
    category: "upsc",
    aliases: ["upsc photo size", "ias form photo size"],
    sourceUrl: "https://upsconline.nic.in/ngrp/assets/PDF/instruction-photo-signature-upload-upsc.pdf",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "Face must cover about 75% of the frame, plain white background, saved as photo.jpg." },
      signature: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg." },
    },
  },
  {
    slug: "upsc-nda",
    name: "UPSC NDA & NA",
    shortName: "NDA",
    authority: "Union Public Service Commission",
    category: "upsc",
    aliases: ["nda photo size"],
    sourceUrl: "https://upsconline.nic.in/ngrp/assets/PDF/instruction-photo-signature-upload-upsc.pdf",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "Face must cover about 75% of the frame, plain white background, saved as photo.jpg." },
      signature: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg." },
    },
  },
  {
    slug: "upsc-cds",
    name: "UPSC CDS (Combined Defence Services)",
    shortName: "CDS",
    authority: "Union Public Service Commission",
    category: "upsc",
    aliases: ["cds photo size"],
    sourceUrl: "https://upsconline.nic.in/ngrp/assets/PDF/instruction-photo-signature-upload-upsc.pdf",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "Face must cover about 75% of the frame, plain white background, saved as photo.jpg." },
      signature: { widthPx: 350, heightPx: 350, minKb: 20, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg." },
    },
  },
  {
    slug: "neet-ug",
    name: "NEET UG",
    shortName: "NEET",
    authority: "National Testing Agency",
    category: "education",
    aliases: ["neet photo size", "neet signature size"],
    sourceUrl: "https://neet.nta.nic.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 236, heightPx: 354, minKb: 10, maxKb: 200, format: jpg, bgColor: "#ffffff", notes: "Postcard photo 4x6 inch also required separately." },
      signature: { widthPx: 236, heightPx: 118, minKb: 4, maxKb: 30, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "jee-main",
    name: "JEE Main",
    shortName: "JEE Main",
    authority: "National Testing Agency",
    category: "education",
    aliases: ["jee main photo size"],
    sourceUrl: "https://jeemain.nta.nic.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 236, heightPx: 354, minKb: 10, maxKb: 200, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 236, heightPx: 118, minKb: 4, maxKb: 30, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "cuet-ug",
    name: "CUET UG",
    shortName: "CUET",
    authority: "National Testing Agency",
    category: "education",
    aliases: ["cuet photo size"],
    sourceUrl: "https://cuet.nta.nic.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 236, heightPx: 354, minKb: 10, maxKb: 200, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 236, heightPx: 118, minKb: 4, maxKb: 30, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "ctet",
    name: "CTET (Central Teacher Eligibility Test)",
    shortName: "CTET",
    authority: "CBSE",
    category: "education",
    aliases: ["ctet photo size"],
    sourceUrl: "https://ctet.nic.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 10, maxKb: 100, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "CTET specifies 3.5 cm (width) x 4.5 cm (height)." },
      signature: { widthPx: 276, heightPx: 118, minKb: 3, maxKb: 30, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "CTET specifies 3.5 cm x 1.5 cm, running handwriting, not block letters." },
    },
  },
  {
    slug: "ugc-net",
    name: "UGC NET",
    shortName: "UGC NET",
    authority: "National Testing Agency",
    category: "education",
    aliases: ["ugc net photo size"],
    sourceUrl: "https://ugcnet.nta.ac.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 236, heightPx: 354, minKb: 10, maxKb: 200, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 236, heightPx: 118, minKb: 4, maxKb: 30, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "gate",
    name: "GATE",
    shortName: "GATE",
    authority: "IIT / IISc",
    category: "education",
    aliases: ["gate photo size"],
    sourceUrl: "https://gate2026.iitg.ac.in/photograph-and-signature.html",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 400, heightPx: 520, minKb: 5, maxKb: 600, format: jpg, bgColor: "#ffffff", notes: "3.5 cm x 4.5 cm, white background, face covering 60-70% of the frame. Allowed range 200x260 to 530x690 px." },
      signature: { widthPx: 400, heightPx: 128, minKb: 3, maxKb: 300, format: jpg, bgColor: "#ffffff", notes: "Width must be 2.75 to 3.75 times the height; black or dark blue ink only. Allowed range 250x80 to 580x180 px." },
    },
  },
  {
    slug: "cat",
    name: "CAT (Common Admission Test)",
    shortName: "CAT",
    authority: "IIMs",
    category: "education",
    aliases: ["cat exam photo size"],
    sourceUrl: "https://iimcat.ac.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 1200, heightPx: 1200, minKb: 10, maxKb: 80, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 800, heightPx: 350, minKb: 10, maxKb: 80, format: jpg, bgColor: "#ffffff", notes: "CAT specifies 80 mm x 35 mm, black pen on white paper." },
    },
  },
  {
    slug: "clat",
    name: "CLAT",
    shortName: "CLAT",
    authority: "Consortium of NLUs",
    category: "education",
    aliases: ["clat photo size"],
    sourceUrl: "https://consortiumofnlus.ac.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 500, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 100, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "nda-army-agniveer",
    name: "Indian Army Agniveer",
    shortName: "Agniveer",
    authority: "Indian Army",
    category: "state",
    aliases: ["agniveer photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 10, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 413, heightPx: 236, minKb: 5, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "upp-constable",
    name: "UP Police Constable",
    shortName: "UP Police",
    authority: "UPPRPB",
    category: "state",
    aliases: ["up police photo size"],
    sourceUrl: "https://uppbpb.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 276, heightPx: 354, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "UPPRPB specifies 35 mm x 45 mm, JPEG, 20 KB to 50 KB." },
      signature: { widthPx: 276, heightPx: 118, minKb: 5, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "UPPRPB specifies 35 mm x 15 mm, JPEG, 5 KB to 20 KB." },
    },
  },
  {
    slug: "bpsc",
    name: "BPSC (Bihar Public Service Commission)",
    shortName: "BPSC",
    authority: "BPSC",
    category: "state",
    aliases: ["bpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", notes: "BPSC now captures the photo live through your webcam during registration, so only the signature is uploaded as a file. Use this preset for printing." },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "mpsc",
    name: "MPSC (Maharashtra Public Service Commission)",
    shortName: "MPSC",
    authority: "MPSC",
    category: "state",
    aliases: ["mpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "mppsc",
    name: "MPPSC (Madhya Pradesh PSC)",
    shortName: "MPPSC",
    authority: "MPPSC",
    category: "state",
    aliases: ["mppsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "rpsc",
    name: "RPSC (Rajasthan Public Service Commission)",
    shortName: "RPSC",
    authority: "RPSC",
    category: "state",
    aliases: ["rpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff", notes: "Rajasthan OTR captures a live photo and also asks for a handwritten specimen plus Hindi and English signatures. Use this preset for printing." },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "wbpsc",
    name: "WBPSC (West Bengal PSC)",
    shortName: "WBPSC",
    authority: "WBPSC",
    category: "state",
    aliases: ["wbpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "tnpsc",
    name: "TNPSC (Tamil Nadu PSC)",
    shortName: "TNPSC",
    authority: "TNPSC",
    category: "state",
    aliases: ["tnpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "kpsc",
    name: "KPSC (Karnataka PSC)",
    shortName: "KPSC",
    authority: "KPSC",
    category: "state",
    aliases: ["kpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "gpsc",
    name: "GPSC (Gujarat PSC)",
    shortName: "GPSC",
    authority: "GPSC",
    category: "state",
    aliases: ["gpsc photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 20, maxKb: 50, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 10, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "indian-passport",
    name: "Indian Passport Application",
    shortName: "Passport",
    authority: "Ministry of External Affairs",
    category: "identity",
    aliases: ["passport size photo", "passport photo 4.5x3.5 cm"],
    sourceUrl: "https://www.passportindia.gov.in",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 630, heightPx: 810, minKb: 10, maxKb: 250, format: jpg, bgColor: "#ffffff", notes: "Passport Seva accepts exactly 630 x 810 px under 250 KB, white background, face covering about 80% of the frame, no spectacles." },
      signature: { widthPx: 630, heightPx: 250, minKb: 5, maxKb: 100, format: jpg, bgColor: "#ffffff", notes: "Black or blue bold pen on white paper, cropped tight to a rectangle, under 100 KB. Photo and signature can be uploaded 12 times at most." },
    },
  },
  {
    slug: "pan-card",
    name: "PAN Card Application",
    shortName: "PAN Card",
    authority: "Income Tax Department",
    category: "identity",
    aliases: ["pan card photo size"],
    sourceUrl: "https://tin.tin.nsdl.com/pan/form49Adsc.html",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 197, heightPx: 276, minKb: 5, maxKb: 20, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "2.5 cm x 3.5 cm colour photo scanned at 200 DPI, maximum 20 KB." },
      signature: { widthPx: 354, heightPx: 157, minKb: 3, maxKb: 10, format: jpg, bgColor: "#ffffff", dpi: 200, notes: "4.5 cm x 2 cm at 200 DPI, maximum 10 KB." },
    },
  },
  {
    slug: "aadhaar-update",
    name: "Aadhaar Enrolment / Update",
    shortName: "Aadhaar",
    authority: "UIDAI",
    category: "identity",
    aliases: ["aadhaar photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 10, maxKb: 100, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "driving-licence",
    name: "Driving Licence (Parivahan Sarathi)",
    shortName: "Driving Licence",
    authority: "Ministry of Road Transport",
    category: "identity",
    aliases: ["driving licence photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 5, maxKb: 20, format: jpg, bgColor: "#ffffff" },
      signature: { widthPx: 140, heightPx: 60, minKb: 5, maxKb: 20, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "voter-id",
    name: "Voter ID (Form 6 / NVSP)",
    shortName: "Voter ID",
    authority: "Election Commission of India",
    category: "identity",
    aliases: ["voter id photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 200, heightPx: 230, minKb: 10, maxKb: 200, format: jpg, bgColor: "#ffffff" },
    },
  },
  {
    slug: "us-visa",
    name: "US Visa / Green Card Lottery (DV)",
    shortName: "US Visa",
    authority: "US Department of State",
    category: "visa",
    aliases: ["us visa photo size 2x2 inch"],
    sourceUrl: "https://travel.state.gov",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 600, heightPx: 600, minKb: 10, maxKb: 240, format: jpg, bgColor: "#ffffff", dpi: 300, notes: "2x2 inch square, white background, head height 50-69% of image." },
    },
  },
  {
    slug: "uk-visa",
    name: "UK Visa",
    shortName: "UK Visa",
    authority: "UK Home Office",
    category: "visa",
    aliases: ["uk visa photo size"],
    sourceUrl: "https://www.gov.uk/guidance/how-to-take-a-photo-for-a-visa-application-or-permission",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 600, heightPx: 750, minKb: 50, maxKb: 6000, format: jpg, bgColor: "#f5f5f5", notes: "UKVI requires at least 600 x 750 px, 50 KB to 6 MB, portrait orientation, plain light background." },
    },
  },
  {
    slug: "schengen-visa",
    name: "Schengen Visa",
    shortName: "Schengen Visa",
    authority: "EU Member States",
    category: "visa",
    aliases: ["schengen visa photo size"],
    lastVerified: "2026-07-01",
    specs: {
      photo: { widthPx: 413, heightPx: 531, minKb: 10, maxKb: 1000, format: jpg, bgColor: "#ffffff", notes: "35mm x 45mm, light background." },
    },
  },
  {
    slug: "canada-visa",
    name: "Canada Visa / PR",
    shortName: "Canada Visa",
    authority: "IRCC",
    category: "visa",
    aliases: ["canada visa photo size"],
    sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/photo-requirements.html",
    lastVerified: "2026-07-28",
    specs: {
      photo: { widthPx: 420, heightPx: 540, minKb: 60, maxKb: 4000, format: jpg, bgColor: "#ffffff", notes: "35mm x 45mm, chin to crown 31-36mm." },
    },
  },
];

export const DOC_LABEL: Record<DocType, string> = {
  photo: "Photo",
  signature: "Signature",
  thumb: "Thumb Impression",
};

export const CATEGORY_LABEL: Record<Exam["category"], string> = {
  ssc: "SSC Exams",
  railway: "Railway (RRB) Exams",
  banking: "Banking Exams",
  upsc: "UPSC Exams",
  state: "State & Police Exams",
  education: "Entrance Exams",
  identity: "Identity Documents",
  visa: "Visa & Immigration",
};

export interface PresetPage {
  exam: Exam;
  docType: DocType;
  spec: DocSpec;
  slug: string;
}

export const PRESET_PAGES: PresetPage[] = EXAMS.flatMap((exam) =>
  (Object.keys(exam.specs) as DocType[]).map((docType) => ({
    exam,
    docType,
    spec: exam.specs[docType]!,
    slug: `${exam.slug}-${docType}-size`,
  })),
);

export function getExam(slug: string): Exam | undefined {
  return EXAMS.find((e) => e.slug === slug);
}

/** Date of the last pass that checked presets against official upload instructions. */
export const SPEC_AUDIT_DATE = "2026-07-28";

/** True when the exam's spec was confirmed in the latest audit rather than only collected earlier. */
export function isSpecAudited(exam: Exam): boolean {
  return exam.lastVerified >= SPEC_AUDIT_DATE;
}

export function getPresetPage(slug: string): PresetPage | undefined {
  return PRESET_PAGES.find((p) => p.slug === slug);
}

export function specLabel(spec: DocSpec): string {
  const kb = spec.minKb ? `${spec.minKb}–${spec.maxKb} KB` : `max ${spec.maxKb} KB`;
  return `${spec.widthPx}×${spec.heightPx} px, ${kb}, ${spec.format.toUpperCase()}`;
}
