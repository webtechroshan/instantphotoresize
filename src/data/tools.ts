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
