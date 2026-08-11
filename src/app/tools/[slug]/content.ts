/** SEO copy for each tool: HowTo steps and FAQ entries also feed the JSON-LD. */
export interface ToolContent {
  steps: string[];
  faqs: { q: string; a: string }[];
}

export const TOOL_CONTENT: Record<string, ToolContent> = {
  "passport-photo-maker": {
    steps: [
      "Upload a front-facing photo taken against a plain, evenly lit wall.",
      "Choose the country or exam size — India 35 × 45 mm, US 2 × 2 inch, Passport Seva 630 × 810 px and others, or enter your own millimetres.",
      "Line your head up with the dashed oval so it fills the share of the frame that size expects, using the zoom slider.",
      "Set the background to plain white or light blue if your application demands it.",
      "Download the single photo, and optionally build a printable sheet of 8, 16 or 24 copies on 4x6 or A4 paper.",
    ],
    faqs: [
      {
        q: "What is the correct passport size photo dimension?",
        a: "In India the standard is 35 × 45 mm. The Passport Seva portal itself wants a digital file of exactly 630 × 810 pixels under 250 KB. A US passport or visa photo is 2 × 2 inches, Canada is 50 × 70 mm and most of Europe uses 35 × 45 mm. Pick the matching entry in the size list and the pixels are calculated for you.",
      },
      {
        q: "How many passport photos fit on a 4x6 print?",
        a: "Eight 35 × 45 mm photos fit comfortably on a 4 × 6 inch sheet with cutting gaps, and you can push it to nine at a tight spacing. An A4 sheet holds up to 24. The tool tells you the capacity of the paper you choose and will not silently drop copies.",
      },
      {
        q: "Will the printed photo be the right physical size?",
        a: "Yes, as long as you print at 100% scale. The sheet is generated at true physical dimensions with the DPI written into the file, so tick 'actual size' and never 'fit to page' in the print dialogue.",
      },
      {
        q: "Can I use this photo for a passport or visa application?",
        a: "The crop, size and background are what the tool controls. Whether the photograph itself is acceptable — no spectacles, neutral expression, recent, no filters, head straight — is up to you, and the final decision always rests with the issuing authority.",
      },
      {
        q: "Is my photo uploaded to a server?",
        a: "No. The cropping, background replacement and sheet layout all run inside your browser on your own device. No copy of your photo is sent anywhere.",
      },
    ],
  },
  "resize-image-kb": {
    steps: [
      "Upload the photo, signature or document image.",
      "Tap one of the KB presets — 20, 50, 100, 200 — or type your own maximum.",
      "If your form also states a minimum size, enter it so the file is padded up rather than left too small.",
      "Press resize and check the reported size before you download.",
    ],
    faqs: [
      {
        q: "How do I resize a photo to 20 KB without it looking terrible?",
        a: "Reduce the pixel dimensions first, then compress. A 200 × 230 px photo at 20 KB looks fine; a 3000 × 4000 px photo squeezed into 20 KB does not. Untick 'keep the original pixel size' and the tool does this for you.",
      },
      {
        q: "My form says the file must be at least 10 KB. Why is mine rejected at 4 KB?",
        a: "Many portals enforce a floor as well as a ceiling, to stop people uploading a blank or unreadable image. Enter the minimum in the second box and the file is padded to clear it without changing how the picture looks.",
      },
      {
        q: "Is KB the same as pixel size?",
        a: "No. Pixels are the dimensions of the picture; KB is how much disk space the file takes. A form usually specifies both, and they are controlled separately — that is why one tool that only does pixels leaves you stuck.",
      },
    ],
  },
  "resize-image-pixel": {
    steps: [
      "Upload the image.",
      "Choose the unit your notification uses — pixels, centimetres, millimetres or inches.",
      "Type the exact width and height, unlocking the aspect ratio if the target shape is different from your photo.",
      "Set the DPI if you are working in physical units, and a maximum KB if the form has a limit.",
      "Download and confirm the dimensions in the file properties.",
    ],
    faqs: [
      {
        q: "How many pixels is a 3.5 × 4.5 cm photo?",
        a: "It depends on the DPI. At 200 DPI it is 276 × 354 pixels, and at 300 DPI it is 413 × 531 pixels. Both are 'correct' physically, which is why notifications usually state the DPI alongside the centimetres.",
      },
      {
        q: "The portal says my photo is not 630 × 810 even though I resized it. Why?",
        a: "Almost always an aspect-ratio lock. Tools that keep the ratio produce something like 630 × 811, and a portal that checks exactly rejects it. Untick the lock here and you get precisely the numbers you typed.",
      },
      {
        q: "Will the image be stretched?",
        a: "Not by default — it is cover-fitted and centred, so faces keep their proportions and the excess is trimmed. Tick 'stretch to fill' only if you want the picture distorted to fit.",
      },
    ],
  },
  "compress-image": {
    steps: [
      "Drop in one image or a whole batch.",
      "Choose a quality level, or a target KB to apply to every file.",
      "Optionally scale the pixels down as a percentage, which saves far more than quality alone.",
      "Download the files one by one, or all of them as a ZIP.",
    ],
    faqs: [
      {
        q: "Which format compresses best?",
        a: "WEBP is usually 25–35% smaller than JPG at the same visible quality, so choose it when the site accepting the file supports it. Government portals almost always want JPG, so use JPG for applications.",
      },
      {
        q: "Does compressing damage the photo?",
        a: "JPG and WEBP are lossy, so some detail is discarded every time. Above roughly 70% quality the difference is hard to see; below 40% you will notice blotches, especially on skin.",
      },
      {
        q: "How many images can I compress at once?",
        a: "As many as your device can hold in memory. Everything runs locally, so there is no per-file limit, no queue and no watermark — but a hundred very large photos will take a while on a phone.",
      },
    ],
  },
  "crop-image": {
    steps: [
      "Upload the image.",
      "Pick a ratio — free, square, 3.5 × 4.5 passport, 16:9 and others.",
      "Drag the box to frame the subject and pull a corner to resize it.",
      "Choose the output format and a KB limit if you need one, then crop and download.",
    ],
    faqs: [
      {
        q: "How do I crop a photo to a passport shape?",
        a: "Choose the 3.5 × 4.5 ratio, then frame your face so the head fills roughly three quarters of the height. For an exact pixel and KB result, use the passport photo maker instead — it enforces the physical size as well as the shape.",
      },
      {
        q: "Does cropping reduce quality?",
        a: "Cropping itself only removes pixels around the edge; the remaining area is untouched. Quality loss only comes from the re-encoding, which is why the tool exports at high quality unless you set a KB limit.",
      },
      {
        q: "Can I crop to a circle?",
        a: "Not here — use the round profile photo tool, which exports a transparent PNG with the corners removed.",
      },
    ],
  },
  "increase-image-size": {
    steps: [
      "Upload the small image.",
      "Choose how much to enlarge it, from 1.5× to 4×.",
      "Add sharpening to counter the softness that any enlargement introduces.",
      "If a form demands a minimum file size, enter the KB floor so the file is padded up to it.",
      "Download the result.",
    ],
    faqs: [
      {
        q: "How do I increase the KB size of a photo?",
        a: "Enter the minimum KB your form requires. The file is padded with harmless filler inside a JPEG comment block, so the picture looks identical but the file clears the floor. Enlarging the pixels also increases the size naturally.",
      },
      {
        q: "Can you really enlarge a photo without losing quality?",
        a: "No tool can add detail the camera never captured. Stepped upscaling plus sharpening, which is what this does, produces a noticeably cleaner result than a single stretch — but if the original is very small or blurred, retake the photo.",
      },
      {
        q: "Why does my form reject a photo that is too small?",
        a: "A floor is there to stop unreadable or blank uploads. Some portals also enforce a minimum pixel size so that the printed identity card is legible.",
      },
    ],
  },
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
