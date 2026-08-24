export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  group: "photo" | "pdf" | "document";
}

export const TOOLS: Tool[] = [
  {
    slug: "passport-photo-maker",
    name: "Passport photo maker",
    tagline: "Any country size, white background, printable sheet",
    h1: "Passport size photo maker",
    title: "Passport Size Photo Maker — Any Country Size + Printable 4x6 Sheet",
    description:
      "Make a passport size photo from any picture: pick the country or exam size, crop with a head-height guide, set a plain white background, then print 8 or 16 copies on a 4x6 or A4 sheet at 300 DPI.",
    intro:
      "Upload any front-facing photo and this tool crops it to the exact physical size your application needs — 35 × 45 mm for India, 2 × 2 inch for a US visa, 630 × 810 px for Passport Seva and ten more — then lays out a print-ready sheet you can hand to any photo shop.",
    group: "photo",
  },
  {
    slug: "resize-image-kb",
    name: "Resize image to KB",
    tagline: "Hit 20 KB, 50 KB, 100 KB or any exact limit",
    h1: "Resize an image to an exact KB size",
    title: "Resize Image to 20 KB, 50 KB, 100 KB or 200 KB — Free KB Resizer",
    description:
      "Compress a photo to the exact KB limit your form allows, and pad it up if the form also has a minimum. Runs in your browser, so nothing is uploaded.",
    intro:
      "Pick the size your upload box allows and the tool searches for the highest quality that still fits. It can also raise a file that is too small, which forms with a lower limit reject.",
    group: "photo",
  },
  {
    slug: "resize-image-pixel",
    name: "Resize by pixel, cm or inch",
    tagline: "Exact dimensions in px, cm, mm or inches",
    h1: "Resize an image to exact dimensions",
    title: "Resize Image in Pixels, CM, MM or Inches — Exact Size, Free",
    description:
      "Set an exact width and height in pixels, centimetres, millimetres or inches at the DPI you choose. No aspect-ratio surprises, nothing uploaded.",
    intro:
      "Type the size your form asks for in whatever unit the notification uses. The tool converts it at your chosen DPI and produces exactly those pixels — not one off.",
    group: "photo",
  },
  {
    slug: "compress-image",
    name: "Image compressor",
    tagline: "Shrink one photo or a hundred, with a ZIP download",
    h1: "Compress images without uploading them",
    title: "Compress Image Online — JPG, PNG & WEBP Compressor, No Upload",
    description:
      "Reduce the file size of one image or a whole folder with a quality slider or a per-file KB target, then download everything as a ZIP.",
    intro:
      "Drop in as many images as you like, choose a quality level or a target size per file, and see exactly how much you saved before you download.",
    group: "photo",
  },
  {
    slug: "crop-image",
    name: "Image cropper",
    tagline: "Free crop or locked ratios, 1:1 to 16:9",
    h1: "Crop an image online",
    title: "Crop Image Online — Free Crop, Square, 16:9 and Passport Ratios",
    description:
      "Crop a photo freely or lock it to a square, passport, 4:3, 16:9 or signature ratio, then export at a KB limit. Everything happens on your device.",
    intro:
      "Drag the box to frame what matters and pull a corner to resize it. Lock a ratio when a form or a platform demands one.",
    group: "photo",
  },
  {
    slug: "increase-image-size",
    name: "Increase image size",
    tagline: "Enlarge pixels, or pad up to a minimum KB",
    h1: "Increase the size of an image",
    title: "Increase Image Size in KB and Pixels — Free Photo Enlarger",
    description:
      "Enlarge a small photo up to 4× with sharpening, or raise a file that is under a form's minimum KB. Free and processed locally.",
    intro:
      "Two different problems solved in one place: a photo whose pixel dimensions are below the minimum a portal accepts, and a file that is simply too small in KB for the upload box.",
    group: "photo",
  },
  {
    slug: "signature-transparent",
    name: "Signature to transparent PNG",
    tagline: "Remove the paper, darken the ink, auto-trim",
    h1: "Make a signature with a transparent background",
    title: "Signature Transparent PNG Maker — Remove Background from Signature",
    description:
      "Turn a photo of your signature on paper into a clean transparent PNG, or a white JPG under a KB limit. Ink darkening and auto-trim included.",
    intro:
      "Photograph your signature on white paper and this tool drops the paper away, darkens the pen strokes and trims the empty border, which is what makes a signature look scanned rather than photographed.",
    group: "photo",
  },
  {
    slug: "thumb-impression",
    name: "Thumb impression maker",
    tagline: "Clean a thumb print to the exact box a form wants",
    h1: "Make a thumb impression image for online forms",
    title: "Thumb Impression Image Maker — 240 x 240 px, 20-50 KB for Bank & Railway Forms",
    description:
      "Turn a photo of your left thumb impression into a clean image at the exact pixel size and KB limit your form asks for — 240 x 240 px for banking exams — in your browser.",
    intro:
      "Banking, railway and police application forms ask for a left thumb impression alongside the photograph and signature, at their own pixel size and KB range. Photograph the impression on white paper and this tool whitens the paper, keeps the ridge detail and lands it inside the box exactly.",
    group: "document",
  },
  {
    slug: "draw-signature",
    name: "Draw signature online",
    tagline: "Sign with your finger or mouse, download instantly",
    h1: "Draw your signature online",
    title: "Draw Signature Online Free — Transparent PNG Signature Maker",
    description:
      "Sign on screen with a finger, stylus or mouse and download a transparent PNG or a white JPG at a KB limit. No account, no upload.",
    intro:
      "No printer, no scanner, no pen on paper. Sign directly on the canvas below and download a clean image you can drop into a form or a PDF.",
    group: "photo",
  },
  {
    slug: "sign-pdf",
    name: "Sign a PDF",
    tagline: "Place your signature on any page and download",
    h1: "Sign a PDF online",
    title: "Sign PDF Online Free — Add Your Signature to Any Page, No Upload",
    description:
      "Add a signature image to any page of a PDF, position it by clicking, and keep the rest of the document untouched. Everything happens in your browser.",
    intro:
      "Upload the document, add a photo of your signature, click where it belongs and download. The PDF is never sent anywhere, which matters for offer letters, agreements and bank forms.",
    group: "pdf",
  },
  {
    slug: "watermark-image",
    name: "Watermark & date stamp",
    tagline: "Protect an ID copy or stamp today's date",
    h1: "Add a watermark or date stamp to a photo",
    title: "Add Watermark to Image Free — Text, Date Stamp, Tiled Watermark",
    description:
      "Put text or today's date on a photo, tiled or in a corner, with control over size, opacity, colour and rotation. Processed locally.",
    intro:
      "Two common needs in one tool: stamping the date onto a photograph that a form requires it on, and watermarking an identity document before you hand a copy over.",
    group: "photo",
  },
  {
    slug: "blur-image-part",
    name: "Blur part of an image",
    tagline: "Hide an Aadhaar number, face or address",
    h1: "Blur or hide part of an image",
    title: "Blur Part of a Photo Online — Hide Aadhaar Number, Face or Address",
    description:
      "Select any area and blur, pixelate or black it out before you share a document copy. Multiple areas supported, nothing uploaded.",
    intro:
      "Before you send a copy of an Aadhaar card, bank statement or marksheet, cover the parts nobody needs to see. Drag a box over each one and choose how thoroughly to hide it.",
    group: "photo",
  },
  {
    slug: "join-photos",
    name: "Join photos into one",
    tagline: "Both sides of an ID in a single file",
    h1: "Join two or more photos into one image",
    title: "Combine Images into One — Join Photos Side by Side or Stacked",
    description:
      "Merge several images into one file, stacked, side by side or in a grid, with a gap and a KB limit. Free and local.",
    intro:
      "Forms that accept one file but want both sides of a card, or a photo and a signature together, are solved by joining the images before you upload.",
    group: "photo",
  },
  {
    slug: "circle-crop",
    name: "Round profile photo",
    tagline: "Circle or rounded-square PNG with an optional border",
    h1: "Make a round profile photo",
    title: "Circle Crop Image Online — Round Profile Photo Maker (PNG)",
    description:
      "Crop a photo into a circle or a rounded square with a transparent background and an optional coloured border. Free, no upload.",
    intro:
      "WhatsApp, LinkedIn and most websites display profile pictures in a circle. Making the image round yourself means you control exactly what gets cut off.",
    group: "photo",
  },
  {
    slug: "social-image-resize",
    name: "Social media resizer",
    tagline: "One image, every platform size at once",
    h1: "Resize an image for social media",
    title: "Social Media Image Resizer — Instagram, YouTube, WhatsApp Sizes",
    description:
      "Generate Instagram, YouTube, Facebook, WhatsApp, LinkedIn, X and Pinterest sizes from one image and download them as a ZIP.",
    intro:
      "Pick the platforms you post on and get every size in one go — correctly cropped from the centre, or fitted inside bars if you would rather keep the whole frame.",
    group: "photo",
  },
  {
    slug: "rotate-image",
    name: "Rotate, flip & straighten",
    tagline: "Fix a sideways photo or a tilted scan",
    h1: "Rotate, flip or straighten an image",
    title: "Rotate Image Online — Flip and Straighten a Tilted Photo Free",
    description:
      "Rotate in 90° steps, mirror horizontally or vertically, and straighten a tilt by up to 15° with automatic edge correction.",
    intro:
      "Phone photos that appear sideways and documents photographed at a slight angle are the two most common reasons an upload looks wrong. Both are fixed here.",
    group: "photo",
  },
  {
    slug: "photo-size-checker",
    name: "Photo size checker",
    tagline: "See the pixels, KB and DPI — then test against an exam",
    h1: "Check the size of a photo before you upload it",
    title: "Photo Size Checker — Check Pixels, KB and DPI Against Exam Rules",
    description:
      "Inspect any image's dimensions, file size, format and stored DPI, then check it against the published rules for 46 exams and applications.",
    intro:
      "Rather than guessing why a portal rejected your file, read exactly what the file is and compare it line by line with what the exam demands.",
    group: "document",
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    tagline: "Every page as an image, at the DPI you choose",
    h1: "Convert a PDF to JPG or PNG",
    title: "PDF to JPG Converter — Every Page as an Image, No Upload",
    description:
      "Turn each page of a PDF into a JPG or PNG at 96 to 300 DPI and download them individually or as a ZIP. Runs entirely in your browser.",
    intro:
      "Useful when a form accepts images but not PDFs, or when you only need one page of a document as a picture.",
    group: "pdf",
  },
  {
    slug: "pdf-organise",
    name: "Organise PDF pages",
    tagline: "Reorder, rotate and delete pages",
    h1: "Organise the pages of a PDF",
    title: "Reorder, Rotate and Delete PDF Pages — Free PDF Page Organiser",
    description:
      "Move pages around, rotate the sideways ones and drop the pages you do not need, without re-encoding anything.",
    intro:
      "See every page as a thumbnail, then move, turn or delete it. Pages are copied across untouched, so text stays selectable and quality is unchanged.",
    group: "pdf",
  },
  {
    slug: "pdf-page-size",
    name: "Change PDF page size",
    tagline: "Force everything onto A4, A5 or Letter",
    h1: "Change the page size of a PDF",
    title: "Change PDF Page Size to A4, A5 or Letter — Free, No Upload",
    description:
      "Re-lay a PDF with mixed or unusual page sizes onto one standard paper size with even margins, so it prints predictably.",
    intro:
      "A document assembled from scans and phone photos usually has pages of several different sizes. This puts all of them on the same paper, centred and scaled to fit.",
    group: "pdf",
  },
  {
    slug: "pdf-unlock",
    name: "Remove a PDF password",
    tagline: "For a password you already know",
    h1: "Remove the password from a PDF",
    title: "Remove PDF Password Online — Unlock a PDF You Can Already Open",
    description:
      "Save a password-protected PDF without its password so you can upload or print it. Your file and password never leave your device.",
    intro:
      "Bank statements and salary slips arrive locked, and portals reject locked files. Type the password once here and download an unlocked copy.",
    group: "pdf",
  },
  {
    slug: "pdf-extract-text",
    name: "Extract text from a PDF",
    tagline: "Copy the text out, page by page",
    h1: "Extract the text from a PDF",
    title: "Extract Text from PDF Free — Copy PDF Text, No Upload",
    description:
      "Pull the text layer out of a PDF, read it page by page, copy all of it or download a .txt file. Works on real text, not scans.",
    intro:
      "Copy content out of a PDF that will not let you select text in a viewer. If the file is a scan there is no text to extract, and the tool tells you so instead of pretending.",
    group: "pdf",
  },
  {
    slug: "photo-signature-combine",
    name: "Photo + signature combiner",
    tagline: "Put both in one image, as SSC and RRB forms demand",
    h1: "Combine photo and signature into one image",
    title: "Combine Photo and Signature in One Image (Exact px + KB) — Free",
    description:
      "Merge your passport photo and signature into a single JPEG in the exact pixel and KB size that SSC, RRB and other exam portals ask for. Free and processed on your device.",
    intro:
      "Some portals — SSC and several railway and state boards among them — accept only a single file containing the photo on top and the signature below. Upload both, set the size, and download the combined image.",
    group: "photo",
  },
  {
    slug: "background-remover",
    name: "Photo background changer",
    tagline: "Plain white or blue background in one click",
    h1: "Change photo background to white or blue",
    title: "Photo Background Remover for Exam Forms — White & Blue Background",
    description:
      "Replace the background of a passport or exam photo with plain white, blue or grey. Runs entirely in your browser — nothing is uploaded.",
    intro:
      "A busy background is the most common reason a photo is rejected after the file size. This tool floods the plain area around you with the background colour your form requires.",
    group: "photo",
  },
  {
    slug: "batch-resize",
    name: "Batch photo resizer",
    tagline: "Resize many photos at once and download a ZIP",
    h1: "Batch resize photos to an exam size",
    title: "Batch Photo Resizer for Exam Forms — Resize Many Photos at Once",
    description:
      "Resize dozens of photos to the same pixel and KB size in one go, then download them as a ZIP. Built for cyber cafés and CSC operators.",
    intro:
      "Drop in as many photos as you like, pick the exam preset, and every file is cropped, resized and compressed to the same specification. Nothing leaves your computer.",
    group: "photo",
  },
  {
    slug: "photo-sheet",
    name: "Passport photo sheet",
    tagline: "Print 8 or 16 copies on 4x6 or A4",
    h1: "Make a printable passport photo sheet",
    title: "Passport Size Photo Sheet Maker — Print 8 or 16 Copies (4x6 / A4)",
    description:
      "Arrange your passport photo into a printable 4x6 or A4 sheet at 300 DPI with cutting guides. Free and offline.",
    intro:
      "Turn one photo into a print-ready sheet you can take to any photo shop. Choose the copies, paper size and whether you want cutting guides.",
    group: "photo",
  },
  {
    slug: "convert",
    name: "Image converter & DPI setter",
    tagline: "JPG, PNG, WEBP, exact KB and 300 DPI",
    h1: "Convert image format, KB size and DPI",
    title: "Image Converter — JPG, PNG, WEBP with Exact KB Size and DPI",
    description:
      "Convert between JPG, PNG and WEBP, force an exact KB range and set 200 or 300 DPI for forms that demand it. Everything runs on your device.",
    intro:
      "Portals reject the wrong file type as readily as the wrong size. Convert the format, land inside the KB window and stamp the DPI the notification asks for.",
    group: "photo",
  },
  {
    slug: "scan",
    name: "Document scanner",
    tagline: "Turn a phone photo into a clean scan",
    h1: "Scan documents with your phone camera",
    title: "Document Scanner Online — Turn a Photo into a Clean Scanned Copy",
    description:
      "Convert a phone photo of a certificate or marksheet into a clean, high-contrast scan and export it as JPG or PDF under a KB limit.",
    intro:
      "Removes the grey cast and shadows from a photographed document so it looks like it came off a flatbed scanner, then compresses it to the size your upload allows.",
    group: "document",
  },
  {
    slug: "pdf-compress",
    name: "PDF size reducer",
    tagline: "Compress a PDF to 100, 200 or 500 KB",
    h1: "Compress PDF to an exact KB size",
    title: "Compress PDF to 100 KB, 200 KB or 500 KB — Free PDF Size Reducer",
    description:
      "Reduce a PDF to the exact KB limit your application form allows. Runs in your browser, so your certificates are never uploaded.",
    intro:
      "Set the maximum size your form accepts and the tool lowers page resolution and quality step by step until the PDF fits.",
    group: "pdf",
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    tagline: "JPG or PNG into a single PDF under a KB limit",
    h1: "Convert images to PDF",
    title: "JPG to PDF Converter with KB Limit — Free and Offline",
    description:
      "Combine photos or scanned pages into one PDF, on A4 or fitted pages, and keep it under the size limit your form allows.",
    intro:
      "Add your images in the right order, choose A4 or fit-to-image pages, and download a single PDF.",
    group: "pdf",
  },
  {
    slug: "pdf-merge",
    name: "Merge & split PDF",
    tagline: "Join files or pull out selected pages",
    h1: "Merge PDFs or extract pages",
    title: "Merge PDF and Split PDF Pages Online — Free, No Upload",
    description:
      "Join several PDFs into one, or extract a page range into a new file. Processed locally in your browser.",
    intro:
      "Applications often want one combined PDF of your certificates — or only page 2 of a marksheet. Both are here.",
    group: "pdf",
  },
];

export function getTool(slug: string) {
  return TOOLS.find((tool) => tool.slug === slug);
}

export const TOOL_GROUP_LABEL: Record<Tool["group"], string> = {
  photo: "Photo tools",
  pdf: "PDF tools",
  document: "Document tools",
};
