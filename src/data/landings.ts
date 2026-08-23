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
          "Build the sheet at 300 DPI: a 4 × 6 inch print is 1200 × 1800 pixels and holds six photographs of this size.",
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
        a: "Six. A 4 × 6 print is 101.6 × 152.4 mm, which takes two columns of 35 mm and three rows of 45 mm; a third column would need 105 mm of width. An A4 sheet holds 36 of the same photo. The eight-per-print figure people quote is for the 35 × 35 mm studio size, not 35 × 45 mm.",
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
          "Separately from the upload, the application and police verification usually ask for printed photographs at 35 × 45 mm — often four to eight copies on matte paper. Build a 4 × 6 sheet at 300 DPI from the same crop — six copies fit at this size, or use A4 for thirty-six — print at 100 per cent, and carry the sheet uncut. Using a different photograph at this stage invites questions.",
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
    title: "4x6 Passport Photo Sheet Generator — 6 Photos on One Print, Free",
    h1: "4 × 6 passport photo sheet with 6 photos",
    description:
      "Build a printable 4 × 6 inch sheet of passport photos at 300 DPI with cut marks — six 35 × 45 mm copies per print — and print it at any shop for the price of one photograph.",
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
            ["4 × 6 in", "35 × 45 mm", "6 (2 × 3)", "1200 × 1800"],
            ["4 × 6 in", "35 × 35 mm (studio)", "8 (2 × 4)", "1200 × 1800"],
            ["4 × 6 in", "2 × 2 in", "6 (2 × 3)", "1200 × 1800"],
            ["A4", "35 × 45 mm", "36 (6 × 6)", "2480 × 3508"],
            ["A4", "25 × 35 mm (stamp)", "64 (8 × 8)", "2480 × 3508"],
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
        a: "Six 35 × 45 mm photographs — two across and three down, with cutting gaps. Eight only fit if the photograph is the 35 × 35 mm studio square, and a 2 × 2 inch US photograph also fits six times. The tool prints the exact capacity of the paper and size you pick before you build the sheet.",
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
  kbLanding(
    30,
    "30 KB sits between the 20 KB examination ceiling and the 50 KB one, and turns up on state board forms, scholarship portals and several university admission sites.",
    [
      {
        heading: "Where 30 KB appears",
        bullets: [
          "State education board and scholarship portals, usually for the photograph only.",
          "University admission forms that accept 10–30 KB signatures.",
          "Older recruitment portals that were written before 50 KB became common.",
          "Document fields that ask for a 'scanned copy under 30 KB' — use the scanner tool, not the photo resizer.",
        ],
      },
      {
        heading: "The pixel size that makes 30 KB easy",
        paragraphs: [
          "At 200 × 230 pixels a 30 KB photograph is comfortable and needs no visible compression at all. At 276 × 354 it is still fine. At 413 × 531 the encoder has to work at roughly sixty per cent quality, which is acceptable but no longer flattering, and beyond 600 pixels wide a 30 KB file starts to look washed out. If the form states a pixel size, follow it; if it states only 30 KB, resize to about 300 pixels wide first and the target is met with room to spare.",
        ],
      },
    ],
    [
      {
        q: "Is 30 KB enough for a passport-size photo?",
        a: "Yes, at the pixel sizes exam portals ask for. A 200 × 230 or 276 × 354 pixel photograph at 30 KB is indistinguishable from the original on screen and prints acceptably.",
      },
      {
        q: "My form says 10–30 KB for the signature. What size should the image be?",
        a: "Around 140 × 60 to 315 × 157 pixels, cropped tight to the ink with a white background. A signature that small reaches 30 KB only if it still carries scanner noise — clean it first.",
      },
      {
        q: "Can I go under the 30 KB limit?",
        a: "Only if the form states no minimum. Many forms state both a floor and a ceiling, and a file below the floor is rejected just as firmly as one above the ceiling.",
      },
    ],
  ),
  kbLanding(
    40,
    "40 KB is a common signature and photograph ceiling on railway, defence and state police application portals.",
    [
      {
        heading: "Forms that ask for 40 KB",
        table: {
          head: ["Where", "Field", "Range"],
          rows: [
            ["RRB Group D, ALP, JE", "Signature", "10–40 KB"],
            ["Several state police boards", "Photograph", "20–40 KB"],
            ["Defence and paramilitary portals", "Photograph or signature", "10–40 KB"],
            ["State transport and revenue forms", "Document scan", "up to 40 KB"],
          ],
        },
      },
      {
        heading: "Signatures behave differently from photographs",
        paragraphs: [
          "A signature is ink on paper: two tones, large flat areas and sharp edges. JPEG handles that badly and produces grey haloes around the strokes, which is why a signature saved at 40 KB can look worse than a photograph at 20 KB. Clean the background to pure white first, crop tight to the ink, and the file drops to a few kilobytes on its own — well inside 40 KB with no visible loss.",
        ],
      },
    ],
    [
      {
        q: "Why is my signature over 40 KB when it is only a small image?",
        a: "Because the paper texture and shadow behind the ink are stored as detail. Cleaning the background to white removes almost all of it and usually takes the file under 10 KB.",
      },
      {
        q: "Does 40 KB mean the photo must be small in pixels?",
        a: "No. 40 KB is comfortable up to about 500 pixels wide. Resize to the pixel size your notification states and check the result rather than shrinking blindly.",
      },
      {
        q: "The form rejects my 39 KB file. Why?",
        a: "Check the format and the dimensions as well as the size. Many portals accept JPEG only, and several enforce a minimum and maximum pixel size that is stated separately from the KB limit.",
      },
    ],
  ),
  kbLanding(
    80,
    "80 KB appears on university, board and public sector portals that accept a larger photograph than the 20–50 KB examination standard.",
    [
      {
        heading: "What 80 KB buys you",
        paragraphs: [
          "80 KB is enough for a 600 × 800 pixel photograph at good quality, or a 413 × 531 passport upload at near-original quality. This is the range where you no longer have to choose between meeting the limit and keeping the photograph looking like you, so use the largest pixel size the form allows rather than the smallest.",
        ],
      },
      {
        heading: "Scanned documents at 80 KB",
        bullets: [
          "Use the black-and-white scan mode rather than a colour photograph of the page.",
          "Keep text at 150 DPI or more so it stays readable after compression.",
          "Crop the desk and shadows out of the frame — they carry more file size than the text does.",
          "Save as JPEG unless the portal asks for PDF, in which case convert after compressing.",
        ],
      },
    ],
    [
      {
        q: "Is 80 KB a lot for a passport-size photo?",
        a: "It is generous. At the pixel sizes forms request, 80 KB allows a quality setting of ninety per cent or higher, which shows no visible compression at all.",
      },
      {
        q: "Should I use PNG to reach 80 KB?",
        a: "For a photograph, no — PNG files are several times larger at the same dimensions. Use PNG only for signatures with a transparent background, and only where the portal accepts it.",
      },
      {
        q: "How do I raise a photo to a minimum of 80 KB?",
        a: "Set the minimum field in the resizer. It increases the quality setting, and if that is not enough it enlarges the pixel dimensions until the floor is met.",
      },
    ],
  ),
  kbLanding(
    150,
    "150 KB is a frequent document and certificate ceiling on recruitment portals, and the upper limit for photographs on several state and central portals.",
    [
      {
        heading: "Photographs, certificates and mark sheets",
        table: {
          head: ["Field", "Typical limit", "Best approach"],
          rows: [
            ["Photograph", "20–150 KB", "Resize to the stated pixels, then cap at 150 KB"],
            ["Signature", "10–50 KB", "Clean to white, crop tight"],
            ["Mark sheet or certificate", "50–150 KB", "Black-and-white scan mode at 150–200 DPI"],
            ["Caste or income certificate", "up to 150 KB", "Scan mode, then convert to PDF if asked"],
          ],
        },
      },
      {
        heading: "Keeping text readable under 150 KB",
        paragraphs: [
          "A photograph of a certificate taken with a phone is three to five megabytes, and compressing it straight to 150 KB turns the small print into grey mush. Convert it to a two-tone scan first: the paper becomes pure white, the text pure black, and the file falls to a few tens of kilobytes while staying sharper than the original photograph. That is also what makes the document look like a scan rather than a snapshot, which is what verification officers expect.",
        ],
      },
    ],
    [
      {
        q: "Can a certificate stay readable at 150 KB?",
        a: "Yes, if you scan rather than photograph it. Two-tone scan mode at 150–200 DPI keeps ten-point text legible well under 150 KB.",
      },
      {
        q: "Should I merge several certificates to fit one 150 KB field?",
        a: "Only when the form asks for a single combined file. Otherwise upload each document in its own field — a merged bundle in a single-document field is a common reason applications are returned.",
      },
      {
        q: "Is 150 KB enough for a photograph?",
        a: "More than enough. At 413 × 531 pixels a 150 KB JPEG is effectively lossless to the eye.",
      },
    ],
  ),
  kbLanding(
    300,
    "300 KB is the usual ceiling for scanned documents, and appears on visa portals, passport uploads and public sector recruitment sites.",
    [
      {
        heading: "Where 300 KB is the limit",
        bullets: [
          "Scanned certificates and mark sheets on recruitment portals.",
          "Visa application uploads that accept 50–300 KB photographs.",
          "Bank and KYC forms that take an identity document image.",
          "Passport Seva supporting documents, where the photograph itself is capped at 250 KB.",
        ],
      },
      {
        heading: "300 KB is enough for a full page",
        paragraphs: [
          "At 300 KB a whole A4 page can be scanned at 200 DPI and stay perfectly readable, which is roughly 1650 × 2340 pixels in two-tone mode. Colour scans of the same page need two to three times as much, so switch to greyscale or black and white unless the portal specifically asks for colour — a seal or a photograph on the document is the only common reason to keep colour.",
        ],
      },
    ],
    [
      {
        q: "How many pages fit in a 300 KB PDF?",
        a: "Two to four scanned pages in black-and-white mode. Beyond that, compress the PDF to a target size instead of guessing, and check the text is still readable afterwards.",
      },
      {
        q: "Is 300 KB enough for a visa photograph?",
        a: "Yes for most missions. Canada accepts 60 KB to 4 MB, the UK 50 KB to 6 MB and the US up to 240 KB — check your own portal, because the floor matters as much as the ceiling.",
      },
      {
        q: "My scan is 4 MB. How do I get it to 300 KB?",
        a: "Convert it to a two-tone scan rather than compressing the colour photograph. That alone usually takes it under 100 KB with sharper text than the original.",
      },
    ],
  ),
  {
    slug: "1mb",
    kind: "kb",
    title: "Reduce Photo or PDF to 1 MB Online — Free, Exact 1024 KB",
    h1: "Reduce a file to 1 MB",
    description:
      "Bring any photo, scan or PDF under 1 MB (1024 KB) in your browser. Nothing is uploaded, and the tool reports the final size before you download.",
    intro:
      "1 MB — 1024 KB — is the most common ceiling for document uploads, and for photographs on portals that do not squeeze them at all. Phone photographs of documents are the files that actually breach it, and the fix is to scan rather than compress.",
    toolSlug: "resize-image-kb",
    toolLabel: "Open the KB resizer",
    sections: [
      {
        heading: "1 MB is a generous limit",
        paragraphs: [
          "A photograph at any size a form asks for fits inside 1 MB without compression worth mentioning, so treat the limit as a warning rather than a target: keep the quality high and simply confirm the file lands under it. Where 1 MB does matter is multi-page scans and phone photographs of documents, which routinely exceed it.",
        ],
      },
      {
        heading: "Getting a multi-page scan under 1 MB",
        bullets: [
          "Scan each page in black-and-white mode instead of photographing it in colour.",
          "Combine the pages into one PDF, then compress the PDF to a target size.",
          "Keep 150–200 DPI: below that, small print stops being readable.",
          "Check every page after compressing, not only the first one.",
        ],
      },
      {
        heading: "Nothing is uploaded",
        paragraphs: [
          "The compression runs inside your browser on your own device, so the photograph, scan or PDF is never sent to a server. It keeps working with the network switched off, which is the simplest way to verify that for yourself — and it matters most for exactly these files, which are usually identity documents.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 1 MB the same as 1024 KB?",
        a: "For upload limits, yes — portals almost always mean 1024 KB. If a form is strict, aim for 1000 KB and the distinction stops mattering.",
      },
      {
        q: "Should I use the full 1 MB for a photograph?",
        a: "No need. A correctly sized passport photograph is 20–100 KB at excellent quality; a 1 MB photograph of the same size only means the pixel dimensions are far larger than the form wants.",
      },
      {
        q: "My PDF is just over 1 MB. What is the quickest fix?",
        a: "Compress the PDF to 900 KB rather than removing pages. The compressor lowers the image quality inside the document until it fits, and leaves the page count alone.",
      },
    ],
  },
  {
    slug: "600x600-px",
    kind: "size",
    title: "600 x 600 Pixel Photo Online — US Visa & Passport Photo Size Free",
    h1: "600 × 600 pixel photo",
    description:
      "Create an exact 600 × 600 pixel square photograph for the US visa, DV lottery and passport uploads, under 240 KB, in your browser with nothing uploaded.",
    intro:
      "600 × 600 pixels is the minimum the US Department of State accepts, and the size the DV lottery and most US visa portals validate exactly. It is a square, which is what catches people out: a normal portrait photograph cropped to 35 × 45 mm will be rejected.",
    toolSlug: "passport-photo-maker",
    toolLabel: "Make a 600 × 600 photo",
    sections: [
      {
        heading: "The full US specification",
        table: {
          head: ["Requirement", "Value"],
          rows: [
            ["Pixel size", "600 × 600 minimum, 1200 × 1200 maximum"],
            ["File size", "Under 240 KB"],
            ["Format", "JPEG"],
            ["Shape", "Square — 1:1, equal width and height"],
            ["Head height", "50–69 per cent of the image height"],
            ["Eye level", "56–69 per cent up from the bottom edge"],
            ["Background", "Plain white or off-white"],
            ["Age of photo", "Taken within the last six months"],
          ],
        },
      },
      {
        heading: "Why square matters",
        paragraphs: [
          "A 2 × 2 inch square is the physical equivalent of 600 × 600 pixels at 300 DPI, and the US is one of the few countries that uses it. If you crop an Indian passport photograph to a square you will usually cut the shoulders or the top of the head, and the head-height rule then fails even though the pixel size is right. Crop from the original photograph instead, with the head centred and the eye line about sixty per cent up the frame.",
        ],
      },
      {
        heading: "Common rejections at 600 × 600",
        bullets: [
          "Head too small — the most frequent reason DV lottery entries are disqualified.",
          "Spectacles, which have not been allowed in US photographs since 2016.",
          "A shadow on the background from a wall behind the subject.",
          "A photograph taken more than six months ago, or reused from a previous application.",
          "A file resized upwards from a small image, which the portal detects as low resolution.",
        ],
      },
      {
        heading: "600 × 600 in other units",
        paragraphs: [
          "600 × 600 pixels equals 2 × 2 inches at 300 DPI, or 50.8 × 50.8 mm, or 5.08 × 5.08 cm. Printed for a paper application, ask for a 2 × 2 inch photograph at actual size — Indian print shops know it as the 'US visa size' and will not produce it unless you say so.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 600 × 600 the same as 2 × 2 inch?",
        a: "Yes, at 300 DPI. Both describe the US passport and visa photograph; one is the upload specification and the other the print size.",
      },
      {
        q: "Can I use a 600 × 600 photo for an Indian passport?",
        a: "No. Passport Seva validates 630 × 810 pixels, which is a portrait rectangle rather than a square.",
      },
      {
        q: "What if my photo is larger than 1200 × 1200?",
        a: "Resize it down to between 600 and 1200 pixels square. Larger files are rejected by the uploader even when the photograph itself is correct.",
      },
      {
        q: "Are spectacles allowed?",
        a: "No. US photographs must show the eyes with no glasses, and a medical exemption needs a signed statement from a doctor.",
      },
    ],
  },
  {
    slug: "413x531-px",
    kind: "size",
    title: "413 x 531 Pixel Photo — 3.5 x 4.5 cm Passport Size at 300 DPI",
    h1: "413 × 531 pixel photo",
    description:
      "413 × 531 pixels is a 3.5 × 4.5 cm passport photograph at 300 DPI. Produce it exactly, at any KB limit, in your browser with nothing uploaded.",
    intro:
      "413 × 531 pixels is the number you get when you convert the standard 35 × 45 mm passport photograph at 300 DPI, which is why so many forms and photo studios quote it. It is the right size for printing and for most uploads — but not for Passport Seva, which validates 630 × 810 instead.",
    toolSlug: "resize-image-pixel",
    toolLabel: "Resize to 413 × 531 px",
    sections: [
      {
        heading: "Where 413 × 531 is used",
        bullets: [
          "Photo studios and print shops, as the digital file behind a printed passport photograph.",
          "State and university portals that state 'passport size photograph, 300 DPI'.",
          "Visa applications for countries that use the 35 × 45 mm standard.",
          "Any form that gives a physical size in centimetres and a DPI rather than a pixel count.",
        ],
      },
      {
        heading: "Where it is the wrong answer",
        paragraphs: [
          "Indian passport applications are the important exception: Passport Seva rejects anything other than 630 × 810 pixels, and 413 × 531 was the older specification that many websites still repeat. Banking examinations are the other one — IBPS, SBI and RBI want 200 × 230 pixels for the photograph and 140 × 60 for the signature, and a 413 × 531 file is refused for being too large.",
        ],
      },
      {
        heading: "The arithmetic",
        table: {
          head: ["Physical size", "200 DPI", "300 DPI", "600 DPI"],
          rows: [
            ["35 × 45 mm", "276 × 354 px", "413 × 531 px", "827 × 1063 px"],
            ["2 × 2 inch", "400 × 400 px", "600 × 600 px", "1200 × 1200 px"],
            ["50 × 70 mm", "394 × 551 px", "591 × 827 px", "1181 × 1654 px"],
          ],
        },
      },
      {
        heading: "Reaching a KB limit at this size",
        paragraphs: [
          "413 × 531 pixels is about 220,000 pixels, which fits comfortably in 20 to 50 KB at a good quality setting. If a form asks for both 413 × 531 and a very small ceiling such as 15 KB, set the maximum and let the tool search for the highest quality that fits rather than compressing repeatedly by hand — each extra save of a JPEG loses detail permanently.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 413 × 531 the standard passport photo size?",
        a: "It is the standard 35 × 45 mm photograph expressed at 300 DPI, and correct for printing and most forms. Indian passport uploads need 630 × 810 instead.",
      },
      {
        q: "Why does my photo studio give me 413 × 531?",
        a: "Because that is what a 35 × 45 mm print needs at 300 DPI. It is a sensible default, but check your own notification before uploading it.",
      },
      {
        q: "Can I enlarge a 200 × 230 photo to 413 × 531?",
        a: "You can, and the tool will do it, but the result is softer because the extra pixels are interpolated. Start from the original photograph whenever you still have it.",
      },
    ],
  },
  {
    slug: "140x60-px",
    kind: "size",
    title: "140 x 60 Pixel Signature — IBPS, SBI & RBI Signature Size Online",
    h1: "140 × 60 pixel signature",
    description:
      "Create an exact 140 × 60 pixel signature image at 10–20 KB for IBPS, SBI and RBI applications, cleaned to a white background, in your browser.",
    intro:
      "140 × 60 pixels is the signature specification for banking examinations — IBPS PO and Clerk, SBI PO and Clerk, RBI and most regional rural bank recruitments — alongside a 200 × 230 pixel photograph. It is a small, wide box, and a signature photographed on lined or grey paper almost never passes it unedited.",
    toolSlug: "signature-transparent",
    toolLabel: "Clean and resize a signature",
    sections: [
      {
        heading: "The banking specification in full",
        table: {
          head: ["Field", "Pixels", "File size", "Format"],
          rows: [
            ["Photograph", "200 × 230 px", "20–50 KB", "JPEG"],
            ["Signature", "140 × 60 px", "10–20 KB", "JPEG"],
            ["Left thumb impression", "240 × 240 px", "20–50 KB", "JPEG"],
            ["Handwritten declaration", "800 × 400 px", "50–100 KB", "JPEG"],
          ],
        },
      },
      {
        heading: "Preparing the signature",
        bullets: [
          "Sign with a black or dark blue pen on plain white unlined paper.",
          "Photograph it in daylight, flat on, with no shadow across the paper.",
          "Clean the background to pure white so the paper texture disappears.",
          "Crop tight to the ink, then resize to 140 × 60 — the aspect ratio is roughly 2.3:1, so a very tall signature will be squeezed.",
          "Save as JPEG unless the portal accepts PNG, and check the file is at least 10 KB if a floor is stated.",
        ],
      },
      {
        heading: "Why 140 × 60 looks blurred",
        paragraphs: [
          "It is a very small canvas for handwriting: a signature reduced from a phone photograph to 140 pixels wide loses the thin strokes first. Cleaning the background before resizing keeps the ink solid, and signing with a slightly thicker pen makes a visible difference. If the portal rejects the file for being under 10 KB after cleaning, raise the minimum KB and the tool will pad the quality rather than the dimensions.",
        ],
      },
      {
        heading: "Thumb impressions and declarations",
        paragraphs: [
          "The same banking forms usually ask for a left thumb impression at 240 × 240 pixels and a handwritten declaration at 800 × 400 pixels. Both are prepared exactly like the signature — ink on white paper, background cleaned, cropped tight — and both are rejected for the same reasons, most often a grey background or a visible desk edge.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the signature size for IBPS PO?",
        a: "140 × 60 pixels, 10–20 KB, JPEG, on a white background — the same specification as SBI, RBI and most bank recruitments.",
      },
      {
        q: "Can I use a PNG signature for a bank exam?",
        a: "Only if the portal lists PNG. Most banking portals accept JPEG only, so convert the cleaned signature before uploading.",
      },
      {
        q: "My signature file is 6 KB but the form wants at least 10 KB. What now?",
        a: "Set the minimum to 10 KB. The tool raises the quality, and enlarges the image slightly if that is not enough, so the file clears the floor without changing how it looks.",
      },
    ],
  },
];

export function getLanding(slug: string): Landing | undefined {
  return LANDINGS.find((landing) => landing.slug === slug);
}
