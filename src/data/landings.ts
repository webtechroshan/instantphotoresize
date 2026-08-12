/** Query-specific landing pages for the highest-volume searches, each pointing at one tool. */
export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Landing {
  slug: string;
  kind: "kb" | "size";
  title: string;
  h1: string;
  description: string;
  intro: string;
  toolSlug: string;
  toolLabel: string;
  sections: LandingSection[];
  faqs: { q: string; a: string }[];
}

const kbLanding = (
  kb: number,
  usedFor: string,
  extra: LandingSection[],
  faqs: { q: string; a: string }[],
): Landing => ({
  slug: `${kb}kb`,
  kind: "kb",
  title: `Resize Photo to ${kb} KB Online — Free, Exact ${kb} KB Without Quality Loss`,
  h1: `Resize a photo to ${kb} KB`,
  description: `Compress any photo, signature or document image to exactly ${kb} KB in your browser. Nothing is uploaded, and the tool tells you the final size before you download.`,
  intro: `${usedFor} Reduce the pixel dimensions first and the ${kb} KB target is reached with no visible loss — this page explains how, and the tool below does it in one step.`,
  toolSlug: "resize-image-kb",
  toolLabel: "Open the KB resizer",
  sections: [
    {
      heading: `How to get exactly ${kb} KB`,
      bullets: [
        "Crop the photograph to the shape your form requires before anything else.",
        "Resize to the pixel dimensions the notification states — this removes most of the file size on its own.",
        `Set the maximum to ${kb} KB and let the tool search for the highest quality that fits.`,
        "Enter the minimum too, if your form states one, so the file is not left under the floor.",
        "Check the reported size, then download and confirm it in the file properties.",
      ],
    },
    {
      heading: `Why compressing straight to ${kb} KB looks bad`,
      paragraphs: [
        `A phone photograph holds around twelve million pixels and three to five megabytes. Forcing that into ${kb} KB makes the JPEG encoder discard detail in eight-by-eight pixel blocks, which is what produces blotchy skin, ringing around the hair and smeared eyes. Reducing the pixel count first means far fewer pixels have to share the same ${kb} KB, so each one keeps its detail and the result looks like a photograph rather than a compression artefact.`,
      ],
    },
    ...extra,
    {
      heading: "Nothing is uploaded",
      paragraphs: [
        "The resizing runs inside your browser on your own device, so your photograph, signature or identity document is never sent to a server. It also keeps working with the network switched off, which is the simplest way to verify that claim for yourself.",
      ],
    },
  ],
  faqs,
});

export const LANDINGS: Landing[] = [
  kbLanding(
    20,
    "20 KB is the most common photograph limit on Indian examination portals, and the tightest one most candidates meet.",
    [
      {
        heading: "Forms that ask for 20 KB",
        table: {
          head: ["Where", "Photograph", "Signature"],
          rows: [
            ["IBPS, SBI, RBI", "20–50 KB, 200 × 230 px", "10–20 KB, 140 × 60 px"],
            ["SSC", "20–50 KB, 3.5 × 4.5 cm", "10–20 KB, 4.0 × 2.0 cm"],
            ["UPSC", "20–200 KB", "20–200 KB"],
            ["RRB", "20–50 KB", "10–40 KB"],
            ["UP Police", "20–50 KB, 35 × 45 mm", "5–20 KB, 35 × 15 mm"],
          ],
        },
      },
      {
        heading: "What 20 KB can hold",
        paragraphs: [
          "At 200 × 230 pixels, 20 KB is generous: the encoder can work at a high quality setting and nothing is visible to the eye. At 413 × 531 pixels it is tight, and at anything larger it is not achievable without obvious damage. If your form allows both a larger pixel size and a 50 KB ceiling, use them — a photograph at the top of the permitted range always looks better than one squeezed to the bottom.",
        ],
      },
    ],
    [
      {
        q: "How do I resize a photo to 20 KB without losing quality?",
        a: "Reduce the pixel dimensions to what the form asks for first, then compress. At 200 × 230 pixels a 20 KB JPEG is indistinguishable from the original at normal viewing size. Compressing a full-resolution photograph straight to 20 KB is what causes visible damage.",
      },
      {
        q: "My photo is 18 KB and the form still rejects it. Why?",
        a: "Check the minimum as well as the maximum, and check the pixel dimensions and format. A form asking for 20–50 KB rejects 18 KB, and a PNG renamed to .jpg is rejected whatever its size.",
      },
      {
        q: "Is 20 KB enough for a signature?",
        a: "More than enough. Signatures are mostly white and compress heavily, so the usual problem is landing under the 10 KB minimum rather than exceeding 20 KB. Raise the JPEG quality or keep the full required pixel size to clear the floor.",
      },
    ],
  ),
  kbLanding(
    50,
    "50 KB is the upper end of the range most Indian examination forms allow for a photograph, and the size to aim for when you have the choice.",
    [
      {
        heading: "Aim near the top of the range, not the bottom",
        paragraphs: [
          "Candidates often compress as hard as they can, on the assumption that smaller is safer. It is not. A photograph at 45 KB against a 50 KB ceiling carries far more detail than the same photograph at 12 KB, and both pass the check. Leave a few kilobytes of margin — some portals measure in kibibytes, and a few re-encode what you upload — but do not aim for the floor.",
        ],
      },
      {
        heading: "Typical 50 KB specifications",
        table: {
          head: ["Board", "Photograph size", "KB range"],
          rows: [
            ["IBPS / SBI / RBI", "200 × 230 px", "20–50 KB"],
            ["SSC", "3.5 × 4.5 cm at 200 DPI", "20–50 KB"],
            ["RRB", "35 × 45 mm", "20–50 KB"],
            ["UP Police", "35 × 45 mm", "20–50 KB"],
            ["Many state boards", "Varies", "20–50 KB"],
          ],
        },
      },
    ],
    [
      {
        q: "Should I target 20 KB or 50 KB when the form allows 20–50?",
        a: "Target the middle to upper part of the range, around 35–45 KB. It keeps more detail than 20 KB and leaves margin below the ceiling.",
      },
      {
        q: "Can I upload a 50 KB photo where the limit is 50 KB exactly?",
        a: "It usually works, but leave a small margin. Portals differ on whether 50 KB means 50,000 or 51,200 bytes, and a file at 49 KB avoids the question entirely.",
      },
      {
        q: "Does 50 KB mean better quality than 20 KB?",
        a: "At the same pixel dimensions, yes — more data means fewer compression artefacts. Across different pixel sizes it does not follow: a large photograph at 50 KB can look worse than a small one at 20 KB.",
      },
    ],
  ),
  kbLanding(
    100,
    "100 KB is the usual limit for a scanned certificate, an identity document or a photograph on a form that is less strict than an examination portal.",
    [
      {
        heading: "Photographs versus documents at 100 KB",
        paragraphs: [
          "For a photograph, 100 KB is comfortable: even at 600 × 800 pixels the quality stays high. For a scanned certificate it is tighter, because a page of text needs sharp edges to remain readable. With a document, reduce the resolution and switch to greyscale before touching the quality slider — a 200 DPI greyscale page is small and legible, while a 300 DPI colour page compressed to 100 KB is neither.",
        ],
      },
      {
        heading: "Where 100 KB appears",
        bullets: [
          "Passport Seva signature upload: under 100 KB.",
          "Many state board certificate uploads: 50–100 KB.",
          "Bank KYC document uploads: often 100 KB per file.",
          "University admission portals: commonly 100–200 KB for a marksheet.",
        ],
      },
    ],
    [
      {
        q: "Can a scanned marksheet fit in 100 KB and stay readable?",
        a: "Yes, if you scan at 150–200 DPI in greyscale and crop the border. A 600 DPI colour scan cannot be compressed to 100 KB while remaining readable, so change the scan settings rather than the compression.",
      },
      {
        q: "Is 100 KB enough for a passport photo?",
        a: "For most examination portals, comfortably. Passport Seva itself allows up to 250 KB for the photograph and 100 KB for the signature, so aim inside those rather than compressing further.",
      },
      {
        q: "The document is still too big after compressing. What now?",
        a: "Remove blank pages and pages the form did not ask for, crop the scanner border, and switch colour pages to greyscale. Those three steps usually save more than any quality setting.",
      },
    ],
  ),
  kbLanding(
    200,
    "200 KB is the standard ceiling for a document upload — a certificate, a marksheet or a PDF page — and the limit UPSC applies to photographs.",
    [
      {
        heading: "Documents are the common case at 200 KB",
        paragraphs: [
          "Most 200 KB limits apply to a scanned page rather than a photograph. Work in this order: crop the page to its edges, convert to greyscale unless a seal or a coloured signature matters, render at 150–200 DPI, and only then reduce the JPEG quality. Reversing that order destroys the legibility of the small print while saving fewer kilobytes.",
        ],
      },
      {
        heading: "UPSC and other 200 KB photograph rules",
        paragraphs: [
          "UPSC's current instructions accept 20–200 KB for both the photograph and the signature, with the face covering around 75 per cent of the frame, three signatures stacked vertically, and the files named photo.jpg and signature.jpg. A 200 KB allowance means you should not be compressing hard at all — prepare the photograph at good quality and simply confirm it lands inside the window.",
        ],
      },
    ],
    [
      {
        q: "How do I reduce a PDF to 200 KB?",
        a: "Render the pages at 150 DPI, use greyscale for text-only pages, delete blank backs, and compress the page images moderately. Check legibility at full size afterwards — a 200 KB file nobody can read is rejected too.",
      },
      {
        q: "Is 200 KB a lot for a photograph?",
        a: "It is generous. A well-prepared examination photograph at the required pixel size typically lands between 20 and 60 KB, so a 200 KB ceiling gives room to keep the quality high.",
      },
      {
        q: "Should I aim well under 200 KB to be safe?",
        a: "Leave a small margin, but not much. Aiming for 60 KB when 200 is allowed throws away detail for no benefit.",
      },
    ],
  ),
  kbLanding(
    500,
    "500 KB is the usual allowance for a multi-page PDF, a set of certificates or a high-resolution photograph on a less restrictive portal.",
    [
      {
        heading: "What fits in 500 KB",
        bullets: [
          "A three to five page greyscale scan at 150 DPI.",
          "A single colour certificate page at 200 DPI with a visible seal.",
          "A high-quality photograph at up to around 1200 × 1600 pixels.",
          "A combined photograph and signature image at generous quality.",
        ],
      },
      {
        heading: "Check the page count as well as the size",
        paragraphs: [
          "Portals that allow 500 KB frequently also cap the number of pages, and the two limits are enforced separately. Reorder the document so the identifying page is first, delete the pages the form did not ask for, and confirm both numbers before uploading. It is common for a file to be within the size limit and refused for having eight pages where five were requested.",
        ],
      },
    ],
    [
      {
        q: "Is 500 KB enough for a five-page scan?",
        a: "Yes, at 150 DPI in greyscale — that comes to roughly 60–100 KB per page. A colour scan at 300 DPI will not fit, so change the scan settings rather than compressing harder.",
      },
      {
        q: "Can I upload a photograph at 500 KB where the form allows it?",
        a: "You can, but examination portals almost never allow that much for a photograph. Check whether the 500 KB figure applies to documents only.",
      },
      {
        q: "Should I merge documents to stay under 500 KB?",
        a: "Only if the form provides one field for them. A merged bundle in a field meant for a single certificate is a common reason an application is returned.",
      },
    ],
  ),
  {
    slug: "3.5x4.5-cm",
    kind: "size",
    title: "3.5 x 4.5 cm Photo Size in Pixels — Convert and Resize Free",
    h1: "3.5 × 4.5 cm photo size, in pixels and in print",
    description:
      "3.5 × 4.5 cm is the standard Indian passport and examination photo size. Here is what it equals in pixels at 200, 300 and 600 DPI, and how to produce it exactly.",
    intro:
      "3.5 × 4.5 cm — the same as 35 × 45 mm — is the size SSC, RRB, UP Police, the Indian passport and most European visas expect. Whether you need it as a file or as prints, the number of pixels depends entirely on the DPI, and this page gives you both.",
    toolSlug: "resize-image-pixel",
    toolLabel: "Resize to 3.5 × 4.5 cm",
    sections: [
      {
        heading: "3.5 × 4.5 cm in pixels",
        table: {
          head: ["DPI", "Pixels", "Use"],
          rows: [
            ["200 DPI", "276 × 354 px", "SSC and several state boards"],
            ["300 DPI", "413 × 531 px", "The usual answer, and the right one for printing"],
            ["600 DPI", "827 × 1063 px", "Professional printing and lamination"],
            ["96 DPI", "132 × 170 px", "Screen only — too small to print"],
          ],
        },
      },
      {
        heading: "Head height inside the frame",
        paragraphs: [
          "The outer size is only half of the specification. Within a 45 mm height, the head is expected to measure roughly 32 to 36 mm from the crown of the hair to the bottom of the chin, with the eye line about 26 to 30 mm above the lower edge. A correctly sized photograph with the head too small in the frame is the most common rejection that people cannot explain.",
        ],
      },
      {
        heading: "Printing it at true size",
        bullets: [
          "Build the sheet at 300 DPI: a 4 × 6 inch print is 1200 × 1800 pixels and holds eight photographs.",
          "Print at 100 per cent or 'actual size' — never 'fit to page'.",
          "Ask for matte paper if the photographs will be signed or stamped.",
          "Measure one print with a ruler before cutting the rest.",
        ],
      },
      {
        heading: "The same size under other names",
        paragraphs: [
          "35 × 45 mm, 3.5 × 4.5 cm and roughly 1.38 × 1.77 inches are all the same photograph. Note that the Indian print-shop 'passport size' is often around 3.5 × 3.5 cm, which is not the same thing and is not accepted for a passport or a visa — ask for 35 × 45 mm explicitly.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many pixels is a 3.5 × 4.5 cm photo?",
        a: "413 × 531 pixels at 300 DPI, or 276 × 354 pixels at 200 DPI. Use the DPI your notification states; if it does not state one, 300 DPI is the safe choice.",
      },
      {
        q: "Is 3.5 × 4.5 cm the same as passport size?",
        a: "In India and most of Europe, yes. A US passport or visa photograph is a 2 × 2 inch square instead, and Canada uses 50 × 70 mm.",
      },
      {
        q: "How many 3.5 × 4.5 cm photos fit on a 4 × 6 print?",
        a: "Eight comfortably, with cutting gaps, and nine at tight spacing. An A4 sheet holds around 24.",
      },
    ],
  },
  {
    slug: "2x2-inch",
    kind: "size",
    title: "2 x 2 Inch Photo Size in Pixels — US Visa & OCI Photo, Free Resizer",
    h1: "2 × 2 inch photo size for US visa and OCI applications",
    description:
      "A 2 × 2 inch photo is 600 × 600 pixels at 300 DPI. Here is the full US visa specification, the head-height rule, and how to produce the file and the prints.",
    intro:
      "The United States uses a square photograph: 2 × 2 inches, which is 51 × 51 mm. It is also the size used for OCI cards and several scholarship applications, and the square shape means a photograph prepared for an Indian 35 × 45 mm form cannot simply be reused.",
    toolSlug: "passport-photo-maker",
    toolLabel: "Make a 2 × 2 inch photo",
    sections: [
      {
        heading: "2 × 2 inch in pixels",
        table: {
          head: ["DPI", "Pixels", "Note"],
          rows: [
            ["300 DPI", "600 × 600 px", "The standard answer and the US Department of State minimum"],
            ["600 DPI", "1200 × 1200 px", "Accepted; the upper end of the allowed range"],
            ["200 DPI", "400 × 400 px", "Below the online minimum — do not use for a US application"],
          ],
        },
      },
      {
        heading: "The US specification in full",
        bullets: [
          "Square, between 600 × 600 and 1200 × 1200 pixels, under 240 KB as a JPEG.",
          "Head height between 1 and 1 3/8 inches — roughly 50 to 69 per cent of the frame.",
          "Eye height between 1 1/8 and 1 3/8 inches from the bottom edge.",
          "Plain white or off-white background, taken within the last six months.",
          "No spectacles, neutral expression, both eyes open, full face towards the camera.",
        ],
      },
      {
        heading: "Printing 2 × 2 inch photographs",
        paragraphs: [
          "For a paper application, print at 2 × 2 inches on photo-quality paper at 100 per cent scale. A 4 × 6 inch sheet holds six of them with cutting margins. Because the shape is square, do not crop a 35 × 45 mm photograph down — re-crop from the original so the head height lands inside the US range rather than at the top of the frame.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many pixels is a 2 × 2 inch photo?",
        a: "600 × 600 pixels at 300 DPI. The US online application accepts anything from 600 × 600 up to 1200 × 1200 pixels, under 240 KB.",
      },
      {
        q: "Can I use my Indian passport photo for a US visa?",
        a: "Not directly. The Indian photograph is 35 × 45 mm and rectangular; the US requires a 2 × 2 inch square with a different head-height range. Re-crop from the original picture.",
      },
      {
        q: "Does the US accept photographs with spectacles?",
        a: "No. Spectacles have not been accepted since 2016, other than in documented medical cases.",
      },
    ],
  },
  {
    slug: "200x230-px",
    kind: "size",
    title: "200 x 230 Pixel Photo — IBPS, SBI & RBI Photo Size, Free Resizer",
    h1: "200 × 230 pixel photo for bank examinations",
    description:
      "200 × 230 pixels with a 20–50 KB file size is the photograph specification for IBPS, SBI and RBI examinations. Resize to it exactly, in your browser.",
    intro:
      "IBPS, SBI, RBI and several other banking recruiters all use the same specification: a photograph of exactly 200 × 230 pixels between 20 and 50 KB, and a signature of 140 × 60 pixels between 10 and 20 KB. This page covers both, and the tool produces them exactly.",
    toolSlug: "resize-image-pixel",
    toolLabel: "Resize to 200 × 230 px",
    sections: [
      {
        heading: "The bank examination specification",
        table: {
          head: ["File", "Pixels", "File size", "Format"],
          rows: [
            ["Photograph", "200 × 230 px", "20–50 KB", "JPEG"],
            ["Signature", "140 × 60 px", "10–20 KB", "JPEG"],
            ["Left thumb impression", "240 × 240 px", "20–50 KB", "JPEG"],
            ["Handwritten declaration", "800 × 400 px", "50–100 KB", "JPEG"],
          ],
        },
      },
      {
        heading: "Why 200 × 230 is easy to get wrong",
        paragraphs: [
          "200 × 230 is not the 35 × 45 mm proportion; it is very slightly wider. If you resize a 3.5 × 4.5 cm photograph directly to 200 × 230 without cropping, the face is squeezed horizontally — enough to look subtly wrong to a verifier even though the file passes every automated check. Crop to the 200 : 230 ratio first, then resize.",
        ],
      },
      {
        heading: "The thumb impression and the declaration",
        paragraphs: [
          "Bank examinations increasingly require a left thumb impression and a handwritten declaration alongside the photograph and signature. Press the thumb once on a stamp pad rather than rolling it, photograph or scan it, clean the background and crop tightly. Write the declaration in your own running handwriting on white paper in black ink — not in capitals, which is explicitly rejected — then clean and crop it to the stated size.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the photo size for IBPS PO and Clerk?",
        a: "200 × 230 pixels, between 20 and 50 KB, as a JPEG. The signature is 140 × 60 pixels between 10 and 20 KB.",
      },
      {
        q: "Is the SSC photo size also 200 × 230?",
        a: "No. SSC specifies 3.5 × 4.5 cm for the photograph and 4.0 × 2.0 cm for the signature, which works out to roughly 276 × 354 and 315 × 157 pixels at 200 DPI. Using the bank size for an SSC form gives the wrong crop shape.",
      },
      {
        q: "My signature is under 10 KB. How do I raise it?",
        a: "Increase the JPEG quality, or keep the full 140 × 60 pixel size rather than shrinking further. A signature is mostly white, so it compresses well below the floor if you push it.",
      },
    ],
  },
  {
    slug: "630x810-px",
    kind: "size",
    title: "630 x 810 Pixel Photo for Passport Seva — Exact Size Under 250 KB",
    h1: "630 × 810 pixel photo for a Passport Seva application",
    description:
      "Passport Seva validates the photograph upload at exactly 630 × 810 pixels under 250 KB. Produce it precisely, with the face proportion the portal expects.",
    intro:
      "Photograph and signature upload is now mandatory for an Indian passport application, and the portal checks the size exactly: 630 × 810 pixels, under 250 KB, with the face filling around 80 per cent of the frame. Attempts are limited, so the file is worth getting right before your first upload.",
    toolSlug: "passport-photo-maker",
    toolLabel: "Make a 630 × 810 px photo",
    sections: [
      {
        heading: "The specification",
        table: {
          head: ["Requirement", "Photograph", "Signature"],
          rows: [
            ["Pixels", "630 × 810 px", "As shown in the portal's box"],
            ["Maximum size", "250 KB", "100 KB"],
            ["Format", "JPEG", "JPEG"],
            ["Face proportion", "Around 75–80% of the frame", "—"],
            ["Background", "Plain white or very light", "Plain white paper"],
            ["Other", "No spectacles, neutral expression, both ears visible", "Black or dark blue ink"],
          ],
        },
      },
      {
        heading: "630 × 810 is not 35 × 45 mm",
        paragraphs: [
          "630 × 810 pixels is a 7 : 9 ratio, while 35 × 45 mm is 7 : 9 as well — but a file prepared at 413 × 531 pixels for printing is not the same file, and resizing it up to 630 × 810 produces a soft photograph that a strict reviewer will notice. Crop and export at 630 × 810 from the original picture instead.",
        ],
      },
      {
        heading: "The limited attempts",
        paragraphs: [
          "A passport application allows only a small number of upload attempts, commonly twelve, before it has to be restarted. Verify the pixel size, the file size and the framing before your first attempt: open the file at full size and confirm the crown of the hair and the chin are both inside the frame, with the eyes above the middle.",
        ],
      },
      {
        heading: "Physical photographs you will still need",
        paragraphs: [
          "Separately from the upload, the application and police verification usually ask for printed photographs at 35 × 45 mm — often four to eight copies on matte paper. Build a 4 × 6 sheet at 300 DPI with eight copies from the same crop, print at 100 per cent, and carry the sheet uncut. Using a different photograph at this stage invites questions.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the photo size for a Passport Seva application?",
        a: "Exactly 630 × 810 pixels as a JPEG under 250 KB, with the face covering around 80 per cent of the frame. The signature must be under 100 KB.",
      },
      {
        q: "Are spectacles allowed in an Indian passport photo?",
        a: "No. Remove them entirely — passport rules are stricter on this than most examination rules.",
      },
      {
        q: "How many upload attempts do I get?",
        a: "Commonly twelve per application, after which you must start again. Prepare and check the file before your first attempt.",
      },
    ],
  },
  {
    slug: "4x6-photo-sheet",
    kind: "size",
    title: "4x6 Passport Photo Sheet — 8 Photos on One Print, Free Generator",
    h1: "4 × 6 passport photo sheet with 8 photos",
    description:
      "Build a printable 4 × 6 inch sheet with 8 passport photos at 300 DPI, with cut marks, and print it at any shop for the price of one photograph.",
    intro:
      "A photo shop charges for a sheet of passport photographs and rarely matches an exact specification. Building the sheet yourself gives you the precise physical size, the quantity you need, and a crop you have already checked — take the file on a phone or a pen drive and any printer can produce it.",
    toolSlug: "photo-sheet",
    toolLabel: "Build a printable sheet",
    sections: [
      {
        heading: "How many photographs fit",
        table: {
          head: ["Paper", "Photo size", "Copies", "Pixels at 300 DPI"],
          rows: [
            ["4 × 6 in", "35 × 45 mm", "8 with gaps, 9 tight", "1200 × 1800"],
            ["4 × 6 in", "2 × 2 in", "6", "1200 × 1800"],
            ["A4", "35 × 45 mm", "Around 24", "2480 × 3508"],
            ["A4", "25 × 35 mm (stamp)", "Around 40", "2480 × 3508"],
          ],
        },
      },
      {
        heading: "The one print setting that matters",
        paragraphs: [
          "Print at 100 per cent or 'actual size', with every 'fit to page' and 'shrink oversized pages' option switched off. That single setting causes nearly every sheet that comes back a few per cent small — and a photograph measuring 33 × 43 mm instead of 35 × 45 mm is exactly what a counter clerk refuses. Measure the first print with a ruler before cutting the rest.",
        ],
      },
      {
        heading: "Paper and finish",
        bullets: [
          "Matte paper if the photographs will be signed, stamped or glued onto a form.",
          "Glossy for a smarter look where nothing will be written across them.",
          "Photo paper rather than plain paper — plain paper photographs are often refused outright.",
          "Ask the shop for a 4 × 6 print, which is the cheapest standard size at any kiosk.",
        ],
      },
      {
        heading: "Cutting cleanly",
        paragraphs: [
          "Cut marks are placed at every corner so a straight edge can follow them. Use a metal ruler and a craft knife rather than scissors if you have one, cut just inside the marks, and keep the corners square — a crooked photograph looks careless on an application even when its measurements are right.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many passport photos fit on a 4 × 6 print?",
        a: "Eight 35 × 45 mm photographs fit comfortably with cutting gaps, and nine at tight spacing. A 2 × 2 inch US photograph fits six times.",
      },
      {
        q: "Will the printed photos be the right size?",
        a: "Yes, provided you print at 100 per cent scale. The sheet is generated at true physical dimensions with the DPI written into the file.",
      },
      {
        q: "Can I print this at a normal photo shop?",
        a: "Yes. Ask for a 4 × 6 inch print at actual size and hand over the file on a phone or a pen drive. It costs the same as a single photograph.",
      },
    ],
  },
];

export function getLanding(slug: string): Landing | undefined {
  return LANDINGS.find((landing) => landing.slug === slug);
}
