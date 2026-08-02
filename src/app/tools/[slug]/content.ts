/** SEO copy for each tool: HowTo steps and FAQ entries also feed the JSON-LD. */
export interface ToolContent {
  steps: string[];
  faqs: { q: string; a: string }[];
}

export const TOOL_CONTENT: Record<string, ToolContent> = {
  "photo-signature-combine": {
    steps: [
      "Upload your passport photo in the first box.",
      "Upload your signature in the second box.",
      "Pick the exam so the two are placed at the sizes that notification specifies.",
      "Choose whether the signature sits below the photo or beside it.",
      "Set the maximum KB your portal allows and download the combined JPEG.",
    ],
    faqs: [
      {
        q: "Which exams need photo and signature in one file?",
        a: "SSC uses a combined image for several of its applications, and a number of railway, state police and university portals do the same. Always read the instruction page of your own form — if it shows one upload box labelled 'photo with signature', this is the tool you need.",
      },
      {
        q: "What layout should I choose?",
        a: "Photo on top with the signature underneath is the standard Indian format. Use the side-by-side layout only if your notification shows that arrangement.",
      },
      {
        q: "Can I use photos that are not yet cropped?",
        a: "Yes, but the result is better if you first crop each one on the main resizer, because this tool places them at the exact preset dimensions.",
      },
    ],
  },
  "background-remover": {
    steps: [
      "Upload the photo you want to fix.",
      "Choose white, blue or grey — whichever your form demands.",
      "Adjust the edge sensitivity if any background is left behind or your hair looks cut.",
      "Download the corrected photo.",
    ],
    faqs: [
      {
        q: "Does this work on any background?",
        a: "It is designed for plain or near-plain walls, which is what exam portals ask for anyway. A busy background — furniture, curtains, other people — will not separate cleanly, and you should take a fresh photo against a plain wall.",
      },
      {
        q: "Which background colour do Indian exam forms want?",
        a: "Most SSC, RRB and UPSC applications ask for a plain white or light-coloured background. Some state police recruitments and a few visa applications specify light blue. Check your own notification.",
      },
      {
        q: "Is my photo uploaded anywhere?",
        a: "No. The processing runs in your browser using your own device's processor, so the image never leaves your phone or computer.",
      },
    ],
  },
  "batch-resize": {
    steps: [
      "Drop in all the photos you want to process.",
      "Select the exam and whether these are photos or signatures.",
      "Press resize and wait for the counter to finish.",
      "Download the files individually or all together as a ZIP.",
    ],
    faqs: [
      {
        q: "How many photos can I process at once?",
        a: "There is no fixed limit — it depends on your device's memory. Fifty to a hundred medium-sized photos is comfortable on a normal laptop.",
      },
      {
        q: "How are the photos cropped?",
        a: "Each one is centre-cropped to the required aspect ratio and then scaled to the exact pixel size. For a single important photo, use the main resizer where you can position the crop yourself.",
      },
      {
        q: "Is this suitable for a cyber café?",
        a: "Yes — that is exactly who it is built for. It works offline once the page has loaded, so a slow connection does not slow you down.",
      },
    ],
  },
  "photo-sheet": {
    steps: [
      "Upload one cropped passport photo.",
      "Choose 4x6 photo paper or an A4 sheet.",
      "Pick the physical photo size and how many copies you want.",
      "Download the 300 DPI sheet and print it, or send it to a photo shop.",
    ],
    faqs: [
      {
        q: "What size is a passport photo in mm?",
        a: "The Indian passport and most exam applications use 35 × 45 mm. US visa and green card photos are 2 × 2 inches (51 × 51 mm). Stamp size is 22 × 27 mm.",
      },
      {
        q: "Why 300 DPI?",
        a: "Print shops need roughly 300 dots per inch for a photo to look sharp on paper. The downloaded file carries that DPI marker, so the printer sizes it correctly.",
      },
      {
        q: "Can I print this at home?",
        a: "Yes, on photo paper, but make sure your printer dialog is set to 'actual size' or 100% — any scaling changes the physical dimensions.",
      },
    ],
  },
  convert: {
    steps: [
      "Upload your image.",
      "Choose the output format your form accepts.",
      "Optionally set the pixel dimensions, the maximum and minimum KB, and the DPI.",
      "Convert and download.",
    ],
    faqs: [
      {
        q: "Why does my form reject a PNG?",
        a: "Most Indian government portals accept JPEG only, because it compresses to the small KB sizes they demand. Convert PNG to JPG here before uploading.",
      },
      {
        q: "What is a minimum KB limit?",
        a: "Some portals reject files that are too small, on the assumption they are low quality. If your file is under the floor, this tool pads it so it lands inside the accepted window without changing how the image looks.",
      },
      {
        q: "Does changing DPI change the file size?",
        a: "No. DPI only tells a printer how large to print the image; the pixels stay the same. Change the width and height if you need a different file size.",
      },
    ],
  },
  scan: {
    steps: [
      "Photograph your document flat, in even light, with the whole page in frame.",
      "Upload the photo and choose black-and-white, greyscale or colour.",
      "Adjust the threshold until the paper is clean white and the text still reads.",
      "Download as JPG, or export the page as a PDF.",
    ],
    faqs: [
      {
        q: "Is this as good as a real scanner?",
        a: "For a certificate or marksheet photographed flat in decent light, the output is close and is normally accepted. For an important legal document, a real scan is still safer.",
      },
      {
        q: "My scan is too dark or spotty.",
        a: "Lower the threshold and retake the photo without a shadow across the page. Direct overhead light with the phone held parallel to the paper gives the best result.",
      },
      {
        q: "Can I make a multi-page PDF?",
        a: "Scan each page here, then combine the JPGs with the image-to-PDF tool.",
      },
    ],
  },
  "pdf-compress": {
    steps: [
      "Upload the PDF you need to shrink.",
      "Enter the maximum size your form accepts, or tap one of the presets.",
      "Press compress and wait — larger documents take a few seconds per page.",
      "Download the smaller PDF.",
    ],
    faqs: [
      {
        q: "How do I reduce a PDF to 200 KB?",
        a: "Set 200 KB as the target here. The tool re-renders each page at a progressively lower resolution and JPEG quality until the whole document fits, so you always get the best quality that still meets the limit.",
      },
      {
        q: "Will the text still be selectable?",
        a: "No. Pages become images, which is how scanned documents behave anyway and is accepted by upload portals. If you need selectable text, remove images from the source document instead.",
      },
      {
        q: "Can it open password-protected PDFs?",
        a: "No. Remove the password in the application that created the file first.",
      },
    ],
  },
  "image-to-pdf": {
    steps: [
      "Add your images — they become pages in the order shown.",
      "Reorder or remove any page with the arrows.",
      "Choose A4 pages or pages sized to each image.",
      "Optionally set a KB limit, then create and download the PDF.",
    ],
    faqs: [
      {
        q: "Which layout should I pick?",
        a: "Choose A4 when the portal expects a document; choose fit-to-image when you are uploading a single certificate photo and do not want white borders.",
      },
      {
        q: "Can I combine photos taken on different phones?",
        a: "Yes. Any JPG or PNG works, and pages are placed in the order you arrange them.",
      },
      {
        q: "Is there a page limit?",
        a: "No fixed limit, though very large documents take longer because everything is processed on your own device.",
      },
    ],
  },
  "pdf-merge": {
    steps: [
      "Add two or more PDFs to merge them, or a single PDF to pull pages out of it.",
      "Reorder the files with the arrows — that becomes the page order.",
      "Press merge, or enter a page range such as 1-3, 5 and press extract.",
      "Download the new PDF.",
    ],
    faqs: [
      {
        q: "How do I combine my certificates into one PDF?",
        a: "Add each PDF in the order the application asks for, then press merge. If your certificates are photos rather than PDFs, use the image-to-PDF tool first.",
      },
      {
        q: "How do I split a PDF?",
        a: "Upload it, type the pages you want to keep — for example 2-4 — and press extract. Repeat with a different range for the other half.",
      },
      {
        q: "Are my documents uploaded to a server?",
        a: "No. Merging and splitting happen entirely in your browser, which matters when the files are your identity documents.",
      },
    ],
  },
};
