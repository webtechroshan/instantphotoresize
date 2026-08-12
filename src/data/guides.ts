export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string }
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number }
  | { type: "table"; head: string[]; rows: string[][] };

export interface Guide {
  slug: string;
  title: string;
  h1: string;
  description: string;
  published: string;
  updated: string;
  readingMinutes: number;
  excerpt: string;
  blocks: Block[];
  faqs?: { q: string; a: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "why-exam-portals-reject-photos",
    title: "Why Exam Portals Reject Your Photo (And How to Fix Each Reason)",
    h1: "Why exam portals reject your photo — and the fix for each reason",
    description:
      "The 11 reasons government exam portals reject a photo or signature upload, what the error message really means, and exactly how to correct each one before you resubmit.",
    published: "2026-07-05",
    updated: "2026-07-28",
    readingMinutes: 7,
    excerpt:
      "Almost every rejection comes down to one of eleven causes, and nine of them are mechanical — dimensions, file size, format. Here is how to read the error and fix it in a minute.",
    blocks: [
      {
        type: "p",
        text: "A rejected upload on the last day of an application window is one of the most common reasons candidates miss an exam. The frustrating part is that the portal rarely tells you what is actually wrong: you get \"Invalid image\" or \"Photo does not meet specifications\" and no detail. Almost every one of those failures maps to a short list of causes.",
      },
      {
        type: "image",
        src: "/guides/crop-framing.svg",
        alt: "Three crop attempts of the same photograph: too far, too close, and correctly framed with the head filling most of the height.",
        caption: "Framing is the most common cause of a silent rejection: the portal wants the head to fill roughly 70–80% of the picture.",
        width: 900,
        height: 390,
      },
      { type: "h2", text: "1. The file is far too large" },
      {
        type: "p",
        text: "A photo from any modern phone is between 2 MB and 8 MB. Forms typically want 20–50 KB, which is roughly a hundredth of that. Resizing to the required pixel dimensions removes most of the data on its own; JPEG quality reduction handles the rest. Never try to reach a KB limit by compression alone — reduce the pixel dimensions first, or the picture turns blotchy.",
      },
      { type: "h2", text: "2. The file is too small" },
      {
        type: "image",
        src: "/guides/kb-vs-pixels.svg",
        alt: "Diagram contrasting the pixel dimensions of a photo with three file sizes: 8 KB below the floor, 34 KB inside the range, and 2.4 MB far above it.",
        caption: "Pixel size and file size are two separate checks. Fix the pixels first, then bring the KB inside the window.",
        width: 880,
        height: 340,
      },
      {
        type: "p",
        text: "Less well known: many portals also enforce a minimum, such as \"between 20 KB and 50 KB\". If you compress aggressively and land at 8 KB, you will be rejected for a file that looks perfectly fine. The fix is to raise JPEG quality until you cross the floor, or to pad the file harmlessly so it sits inside the window.",
      },
      { type: "h2", text: "3. The pixel dimensions are wrong" },
      {
        type: "p",
        text: "\"Passport size\" is not a single number. SSC wants 200×230 px, several banking forms want 200×230 or 240×320, UPSC accepts a range, and visa applications are specified in millimetres at a fixed DPI. Copying a size from a friend's application is the single most common cause of silent rejection. Use the specification printed in your own notification.",
      },
      { type: "h2", text: "4. The aspect ratio is wrong" },
      {
        type: "p",
        text: "Some portals accept a size range but require a particular ratio, and stretching a photo to fit distorts the face. Always crop to the correct ratio and then scale — never squash. A cropping tool that locks the ratio prevents this entirely.",
      },
      { type: "h2", text: "5. The format is not what was asked for" },
      {
        type: "p",
        text: "JPG is expected almost everywhere. A file renamed from .png to .jpg is still a PNG internally and will be rejected by a strict validator. Re-encode properly instead of renaming. Note also that some portals reject .jpeg and want .jpg — the same format, different extension.",
      },
      { type: "h2", text: "6. The DPI is below the requirement" },
      {
        type: "p",
        text: "Forms that ask for 200 or 300 DPI are checking metadata inside the JPEG, not real detail. If your image has no DPI tag, or the default 72, it may fail. Setting the tag correctly is enough.",
      },
      { type: "h2", text: "7. Background is not plain" },
      {
        type: "p",
        text: "A white or light background is nearly universal for photos. Patterned walls, doorways, curtains and shadows behind the head are all grounds for rejection at the verification stage even if the upload succeeds — which is worse, because you find out later.",
      },
      { type: "h2", text: "8. Face coverage and framing" },
      {
        type: "ul",
        items: [
          "The face should occupy roughly 60–70% of the frame height.",
          "Both ears and the full head should be visible, with a small gap above the hair.",
          "Look straight at the camera with a neutral expression and closed mouth.",
          "No cap, hat or sunglasses; ordinary spectacles are usually fine if there is no glare.",
        ],
      },
      { type: "h2", text: "9. The signature is not on white paper" },
      {
        type: "p",
        text: "Photographing a signature on lined or coloured paper leaves grey pixels that portals often flag. Sign in black or blue ink on plain white paper, photograph it from directly above in daylight, then clean the background so it becomes pure white with dark ink.",
      },
      { type: "h2", text: "10. The file name is unacceptable" },
      {
        type: "p",
        text: "Spaces, brackets, Hindi characters and long names break some upload scripts. Use something plain like photo.jpg and sign.jpg.",
      },
      { type: "h2", text: "11. The upload was cut off" },
      {
        type: "p",
        text: "Portals are heavily loaded near a deadline, and a slow connection can truncate an upload so the server receives a corrupt file. Apply early, and if a valid file keeps failing, retry on a different network before assuming the file is wrong.",
      },
      { type: "h2", text: "A checklist before you upload" },
      {
        type: "ol",
        items: [
          "Read the dimension, KB range, format and DPI from your own notification.",
          "Crop to the exact ratio, then resize to the exact pixel size.",
          "Compress into the KB window — check the minimum as well as the maximum.",
          "Confirm the background is plain and the face fills the frame correctly.",
          "Rename to photo.jpg / sign.jpg and keep a copy for the admit card stage.",
        ],
      },
      {
        type: "note",
        text: "Keep the originals. You will usually need the same photo again for the admit card, document verification and joining formalities, and using a different photograph later can raise questions.",
      },
    ],
    faqs: [
      {
        q: "The portal says my photo is invalid but gives no reason. What should I check first?",
        a: "Check pixel dimensions and file size against the notification, in that order. Together they account for the large majority of rejections. Then confirm the file is a real JPG and not a renamed PNG.",
      },
      {
        q: "Can I just compress my photo until it is under the limit?",
        a: "No. Compressing a full-resolution photo to 20 KB produces heavy artefacts. Resize to the required pixel dimensions first — that removes most of the file size — and only then adjust JPEG quality.",
      },
    ],
  },
  {
    slug: "passport-size-photo-dimensions",
    title: "Passport Size Photo Dimensions: cm, mm, Inches and Pixels Explained",
    h1: "Passport size photo dimensions in cm, mm, inches and pixels",
    description:
      "What passport size actually means in India, the 3.5 x 4.5 cm and 2 x 2 inch standards, and how to convert any of them to pixels at 200, 300 or 600 DPI.",
    published: "2026-07-08",
    updated: "2026-07-28",
    readingMinutes: 6,
    excerpt:
      "There is no single passport size. India uses 3.5 x 4.5 cm, the US uses 2 x 2 inches, and online forms use pixels — here is how they convert.",
    blocks: [
      {
        type: "p",
        text: "\"Passport size photo\" means different things in a print shop, on a visa application and inside an online form. Getting it wrong wastes both money at the printer and attempts on a portal, so it is worth understanding the three measurement systems and how to move between them.",
      },
      {
        type: "image",
        src: "/guides/head-height-guide.svg",
        alt: "A 35 by 45 millimetre photograph marked with a 32 to 36 millimetre head height and an eye line 26 to 30 millimetres from the bottom edge.",
        caption: "What 35 × 45 mm actually means in practice: the head height and eye line matter as much as the outer dimensions.",
        width: 820,
        height: 380,
      },
      { type: "h2", text: "The common physical standards" },
      {
        type: "table",
        head: ["Standard", "Size", "Typical use"],
        rows: [
          ["Indian passport photo", "3.5 × 4.5 cm (35 × 45 mm)", "Indian passport, most Schengen and UK visas"],
          ["Indian print-shop \"passport size\"", "3.5 × 3.5 cm approximately", "School and office forms, ID cards"],
          ["US visa / OCI", "2 × 2 inches (51 × 51 mm)", "US visa, OCI card, some scholarships"],
          ["Stamp size", "2 × 2.5 cm", "Attached to physical application forms"],
          ["Postcard size", "4 × 6 inches", "Sheets of multiple photos when printing"],
        ],
      },
      {
        type: "note",
        text: "The photo a local studio hands you as \"passport size\" is often square-ish and not 3.5 × 4.5 cm. For a passport or visa, ask explicitly for 35 × 45 mm.",
      },
      { type: "h2", text: "Converting physical size to pixels" },
      {
        type: "image",
        src: "/guides/dpi-conversion.svg",
        alt: "Formula converting millimetres to pixels, with worked examples at 200, 300 and 600 DPI for a 35 by 45 millimetre photo.",
        caption: "The same physical size becomes a different number of pixels at each DPI. 300 DPI is the safe default.",
        width: 860,
        height: 320,
      },
      {
        type: "p",
        text: "Pixels only have a physical meaning once you fix a DPI (dots per inch). The formula is simply: pixels = centimetres ÷ 2.54 × DPI. So 3.5 × 4.5 cm at 300 DPI is 413 × 531 px, and at 600 DPI it is 827 × 1063 px.",
      },
      {
        type: "table",
        head: ["Physical size", "At 200 DPI", "At 300 DPI", "At 600 DPI"],
        rows: [
          ["3.5 × 4.5 cm", "276 × 354 px", "413 × 531 px", "827 × 1063 px"],
          ["3.5 × 3.5 cm", "276 × 276 px", "413 × 413 px", "827 × 827 px"],
          ["2 × 2 inches", "400 × 400 px", "600 × 600 px", "1200 × 1200 px"],
          ["2 × 2.5 cm", "157 × 197 px", "236 × 295 px", "472 × 591 px"],
        ],
      },
      { type: "h2", text: "Why online forms ask for small pixel sizes" },
      {
        type: "p",
        text: "Sizes such as 200 × 230 px or 160 × 210 px exist because the photo is only ever displayed on an admit card or a screen, and the portal wants files small enough to store for millions of candidates. These are display sizes, not print sizes — do not use a 200 × 230 px file at a printer, and do not upload a 300 DPI print file to a form asking for 200 × 230 px.",
      },
      { type: "h2", text: "Printing a sheet of photos" },
      {
        type: "p",
        text: "For printing, work at 300 DPI on a standard paper size. A 4 × 6 inch sheet holds eight 3.5 × 4.5 cm photos comfortably; an A4 sheet holds around thirty. Add thin cutting guides between them, print at \"actual size\" with scaling off, and check with a ruler before cutting the whole sheet.",
      },
      { type: "h2", text: "Which one do you actually need?" },
      {
        type: "ul",
        items: [
          "Online exam or job form: use the exact pixel size and KB range in the notification.",
          "Passport or visa: 35 × 45 mm (or 2 × 2 inches for the US), printed at 300 DPI or higher.",
          "Physical form: whatever the form's box measures, usually stamp or 3.5 × 3.5 cm.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is passport size photo in pixels?",
        a: "There is no single answer because pixels depend on DPI. 3.5 × 4.5 cm is 413 × 531 px at 300 DPI and 276 × 354 px at 200 DPI. Online forms usually specify their own pixel size directly, such as 200 × 230 px.",
      },
      {
        q: "Is 2 x 2 inch the same as passport size?",
        a: "No. 2 × 2 inches (51 × 51 mm) is the US standard. India and most European countries use 35 × 45 mm, which is taller than it is wide.",
      },
    ],
  },
  {
    slug: "resize-photo-to-20kb",
    title: "How to Resize a Photo to 20 KB Without Ruining the Quality",
    h1: "How to resize a photo to 20 KB without ruining the quality",
    description:
      "A step by step method for getting a photo under a 20 KB or 50 KB limit while keeping the face clear, and the mistakes that cause blotchy rejected uploads.",
    published: "2026-07-11",
    updated: "2026-07-28",
    readingMinutes: 5,
    excerpt:
      "The order of operations matters more than the tool: crop, then resize to the exact pixels, and only then compress.",
    blocks: [
      {
        type: "p",
        text: "A 20 KB limit sounds impossible next to a 5 MB phone photo, but the limit is paired with a small pixel size, and that is what makes it achievable. The trick is doing the steps in the right order.",
      },
      {
        type: "image",
        src: "/guides/kb-vs-pixels.svg",
        alt: "Diagram showing a photo below the KB floor, inside the accepted range, and far above the limit.",
        caption: "Aim for the middle of the range. A file that lands under the minimum is rejected just as firmly as one that is too large.",
        width: 880,
        height: 340,
      },
      { type: "h2", text: "Why compression alone fails" },
      {
        type: "p",
        text: "JPEG compression discards detail in 8 × 8 pixel blocks. Squeezing a 4000 × 3000 px photo into 20 KB forces it to throw away almost everything, and you see the result as square patches and colour smears across the face. Reduce the pixel count first and the compressor has far less work to do at the same file size.",
      },
      { type: "h2", text: "The right order" },
      {
        type: "ol",
        items: [
          "Crop to the required aspect ratio — for 200 × 230 px that is roughly 1:1.15 — keeping the head centred.",
          "Resize to the exact pixel dimensions from the notification. Do not go larger \"for safety\".",
          "Export as JPG and lower the quality gradually until the file lands inside the KB window.",
          "If the file falls below a stated minimum, raise the quality back up a little.",
          "Zoom to 100% and check the eyes and edges of the face for blockiness.",
        ],
      },
      { type: "h2", text: "What makes a photo compress badly" },
      {
        type: "ul",
        items: [
          "Busy backgrounds. A plain white wall compresses to a fraction of the size of a bookshelf.",
          "Noise from low light. Grain is random detail, and random detail is expensive to store.",
          "Heavy sharpening filters, which add high-contrast edges everywhere.",
          "Screenshots of photos, which add compression on top of compression.",
        ],
      },
      {
        type: "p",
        text: "If you cannot reach the limit cleanly, retake the photo against a plain wall in daylight. Two minutes there saves more quality than any amount of tuning afterwards.",
      },
      { type: "h2", text: "Watch the minimum as well" },
      {
        type: "p",
        text: "\"20 KB to 50 KB\" means a 12 KB file is invalid. Aim for the middle of the range — around 35 KB for that example — so small differences in how the portal measures the file cannot push you outside it.",
      },
      {
        type: "note",
        text: "Do all of this on your own device where possible. A photo of your face and your signature together is exactly the material used for identity fraud, so avoid uploading them to random websites that process files on a server.",
      },
    ],
    faqs: [
      {
        q: "Does resizing to 20 KB make my photo blurry?",
        a: "It should not. Because the required pixel size is small, a 20 KB JPEG at 200 × 230 px carries enough data to look clean. Blurriness comes from compressing a large image instead of resizing it first.",
      },
      {
        q: "Can I increase a photo's file size to meet a minimum KB requirement?",
        a: "Yes. Raise the JPEG quality, or pad the file so it crosses the floor without changing how it looks. A file below the minimum is rejected just as firmly as one above the maximum.",
      },
    ],
  },
  {
    slug: "signature-image-for-online-forms",
    title: "How to Make a Clean Signature Image for Online Forms",
    h1: "How to make a clean signature image for online forms",
    description:
      "How to photograph or scan a signature, clean the background to pure white, darken the ink and hit the exact pixel and KB requirements exam portals ask for.",
    published: "2026-07-15",
    updated: "2026-07-28",
    readingMinutes: 5,
    excerpt:
      "Signatures are rejected more often than photos, almost always because of grey paper, thin ink or the wrong shape.",
    blocks: [
      {
        type: "p",
        text: "Signature uploads have tighter limits than photos — often 140 × 60 px at 10–20 KB — and the shape is unusually wide, so a casual phone snap rarely fits. The good news is that a clean signature image takes about three minutes to produce.",
      },
      {
        type: "image",
        src: "/guides/signature-cleanup.svg",
        alt: "A signature photographed on grey paper with a shadow, next to the same signature cleaned to dark ink on a white background.",
        caption: "Left: straight from the phone camera. Right: background dropped, ink darkened, edges trimmed.",
        width: 860,
        height: 280,
      },
      { type: "h2", text: "Signing" },
      {
        type: "ul",
        items: [
          "Use plain white unlined paper. Lines and squares survive compression and show up as grey marks.",
          "Sign with a black or blue ballpoint or gel pen. Pencil and light-coloured ink almost disappear after resizing.",
          "Sign larger than usual — roughly 6–8 cm wide — so detail survives the downscale.",
          "Match the signature you will use on the answer sheet and at verification. A mismatch causes real problems later.",
        ],
      },
      { type: "h2", text: "Capturing" },
      {
        type: "ol",
        items: [
          "Place the paper on a flat surface in bright, indirect daylight.",
          "Hold the camera directly above the paper, not at an angle, so the signature is not skewed.",
          "Make sure your own shadow does not fall across the paper.",
          "Fill the frame with the signature and a small white margin.",
        ],
      },
      { type: "h2", text: "Cleaning up" },
      {
        type: "p",
        text: "Even a good photo of white paper is not white — it is light grey, sometimes with a colour cast from indoor lighting. Cleaning the background pushes those near-white pixels to pure white and the ink to a strong dark tone. The result compresses far better, because a mostly-white image with a few dark strokes is very cheap to store, so hitting a 10–20 KB limit becomes easy.",
      },
      { type: "h2", text: "Sizing" },
      {
        type: "p",
        text: "Crop tightly to the ink with a thin white border, then resize to the exact dimensions the form asks for. Do not stretch a square crop into a wide box: crop to the ratio and the signature keeps its proportions.",
      },
      { type: "h2", text: "Drawing instead of scanning" },
      {
        type: "p",
        text: "If you have no printer, scanner or decent light, drawing the signature with a finger or stylus on a touchscreen is a legitimate alternative and produces a perfectly clean image. Practise a few times so it matches your usual signature closely.",
      },
      {
        type: "note",
        text: "Some exams also require a thumb impression. Use the same method — blue or black ink pad on white paper, photographed from directly above — and check whether the notification asks for the left or right thumb.",
      },
    ],
    faqs: [
      {
        q: "Why is my signature rejected when the size is correct?",
        a: "Usually the background. Grey or off-white paper, visible ruled lines, or shadow across the page all trigger checks. Clean the background to pure white and darken the ink before resizing.",
      },
      {
        q: "Can I take a screenshot of a signature from a PDF?",
        a: "It is better to re-capture it. A screenshot is already compressed and low resolution, and re-compressing to 10 KB adds visible artefacts to thin strokes.",
      },
    ],
  },
  {
    slug: "reduce-pdf-size-for-upload",
    title: "How to Reduce a PDF to 200 KB or 500 KB for a Form Upload",
    h1: "How to reduce a PDF to 200 KB or 500 KB for a form upload",
    description:
      "Why scanned certificates end up as huge PDFs, how to compress them to a specific KB limit, and how to keep the text readable for document verification.",
    published: "2026-07-19",
    updated: "2026-07-28",
    readingMinutes: 6,
    excerpt:
      "Scanned marksheets are almost always the largest file in an application. Here is how to bring one under a limit without making it unreadable.",
    blocks: [
      {
        type: "p",
        text: "Application portals commonly cap document uploads at 200 KB, 500 KB or 1 MB, while a phone-scanned marksheet is 3–10 MB. The size comes from the images inside the PDF, so that is what has to change.",
      },
      { type: "h2", text: "Why scans are so large" },
      {
        type: "ul",
        items: [
          "A phone camera captures 12 megapixels of a page that only needs about 1.5 megapixels to be readable.",
          "Colour scanning stores three channels where a certificate needs barely any colour.",
          "Every page is a separate full-resolution image; a four-page document is four times the problem.",
          "Some scanner apps default to maximum quality with no compression at all.",
        ],
      },
      { type: "h2", text: "The order that works" },
      {
        type: "ol",
        items: [
          "Crop each page to the page edges. Desk, hands and background can be a third of the pixels.",
          "Convert to greyscale, or to black and white if the document is plain text with no photo or stamp.",
          "Reduce the resolution to about 150–200 DPI, which is enough for a clerk to read comfortably.",
          "Compress to the target KB and then open the result to confirm every line is still legible.",
        ],
      },
      { type: "h2", text: "Do not shrink past readability" },
      {
        type: "p",
        text: "A certificate compressed until the roll number is ambiguous is worse than a rejected upload — it can hold up verification much later. If a document cannot reach the limit while staying readable, rescan it properly rather than compressing harder: a clean 200 DPI greyscale scan of a cropped page is usually smaller and clearer than an aggressively compressed photo.",
      },
      { type: "h2", text: "Text PDFs are a special case" },
      {
        type: "p",
        text: "A PDF exported from a word processor is already tiny and made of real text. Running it through an image-based compressor will make it larger and turn selectable text into a picture. If your PDF is already smaller than the limit, upload it unchanged.",
      },
      { type: "h2", text: "Splitting and merging" },
      {
        type: "p",
        text: "Forms often want a single PDF of several certificates, or only page 2 of a multi-page file. Merge in the order the form lists, and if a combined file exceeds the limit, compress after merging rather than before, so you can see the total.",
      },
      {
        type: "note",
        text: "Certificates contain your name, date of birth, photo and identity numbers. Prefer tools that process files inside your browser or on your phone rather than uploading them to a server you know nothing about.",
      },
    ],
    faqs: [
      {
        q: "Will compressing a PDF make my certificate unreadable?",
        a: "Not if you crop, convert to greyscale and target around 150–200 DPI. Problems come from compressing a full-colour 12 megapixel scan directly to a small size.",
      },
      {
        q: "My PDF is already under the limit but the portal rejects it. Why?",
        a: "Check the page count, the allowed format, and whether the file is password-protected. Encrypted PDFs are rejected by most upload validators even when the size is fine.",
      },
    ],
  },
  {
    slug: "dpi-explained",
    title: "DPI Explained: What 200 DPI and 300 DPI Mean for Form Uploads",
    h1: "DPI explained: what 200 DPI and 300 DPI mean for uploads",
    description:
      "What DPI actually measures, why a form asking for 300 DPI is checking metadata rather than quality, and how to set it correctly without resizing your photo.",
    published: "2026-07-22",
    updated: "2026-07-28",
    readingMinutes: 4,
    excerpt:
      "DPI is a printing instruction stored as a tag. Understanding that removes most of the confusion around \"my photo must be 300 DPI\".",
    blocks: [
      {
        type: "p",
        text: "DPI — dots per inch — describes how many pixels are packed into each printed inch. It says nothing about how much detail an image contains on its own; it only becomes meaningful when the image is printed or when a form insists on a particular value.",
      },
      {
        type: "image",
        src: "/guides/dpi-conversion.svg",
        alt: "Formula for converting millimetres to pixels with worked examples at 200, 300 and 600 DPI.",
        caption: "The whole of DPI in one line: pixels = millimetres ÷ 25.4 × DPI.",
        width: 860,
        height: 320,
      },
      { type: "h2", text: "The relationship you need" },
      {
        type: "p",
        text: "Pixels = inches × DPI. A 600 × 600 px image printed at 300 DPI is 2 × 2 inches; the same file printed at 150 DPI is 4 × 4 inches and looks coarser. The pixels never changed — only the size they were spread across.",
      },
      { type: "h2", text: "Why forms ask for it" },
      {
        type: "p",
        text: "When an online form asks for 200 or 300 DPI, its validator is reading the DPI tag inside the JPEG header. Setting that tag does not change a single pixel of your image, and increasing it does not add detail. If your file already has the right pixel dimensions, correcting the tag is all that is needed.",
      },
      {
        type: "note",
        text: "Images saved by many phone apps and web tools carry no DPI tag, or default to 72. That is a common reason a correctly sized photo is still rejected by a strict portal.",
      },
      { type: "h2", text: "When DPI genuinely matters" },
      {
        type: "ul",
        items: [
          "Printing photos: aim for 300 DPI at the physical size you want. Below about 200 DPI, print looks soft.",
          "Scanning documents: 150–200 DPI is readable; 300 DPI is comfortable; above 400 DPI mostly adds file size.",
          "Screen display: irrelevant. Only pixel dimensions matter.",
        ],
      },
      { type: "h2", text: "A worked example" },
      {
        type: "p",
        text: "A form wants a 3.5 × 4.5 cm photo at 300 DPI. Convert: 3.5 cm ÷ 2.54 = 1.378 inches, × 300 = 413 px; 4.5 cm gives 531 px. So export 413 × 531 px with the DPI tag set to 300. If you export 413 × 531 px but leave the tag at 72, the picture is right and the metadata is wrong — and some validators will still refuse it.",
      },
    ],
    faqs: [
      {
        q: "Can I convert a 72 DPI photo to 300 DPI?",
        a: "You can set the tag to 300, and for a form that is usually what is being checked. It does not add real detail — for printing you need enough pixels for the physical size at 300 DPI.",
      },
      {
        q: "Is higher DPI always better?",
        a: "No. Beyond what the output device can reproduce, extra DPI only increases file size, which works against a KB limit.",
      },
    ],
  },
  {
    slug: "documents-checklist-for-exam-forms",
    title: "Documents Checklist Before You Start an Exam Application",
    h1: "The document checklist to prepare before you open an exam form",
    description:
      "Everything to have ready — photo, signature, thumb impression, certificates, IDs and payment details — before starting a government exam application, with the sizes each needs.",
    published: "2026-07-25",
    updated: "2026-07-28",
    readingMinutes: 6,
    excerpt:
      "Most failed applications are not rejected, they are abandoned halfway because something was not ready. Prepare the file set once and reuse it all year.",
    blocks: [
      {
        type: "p",
        text: "Application portals time out, and sessions expire while you hunt for a certificate. Preparing a single folder of correctly sized files before you begin turns a stressful hour into ten minutes, and the same folder works for every form you fill that year.",
      },
      { type: "h2", text: "Images" },
      {
        type: "ul",
        items: [
          "Recent passport photo, plain light background, taken within the last three to six months.",
          "Signature in black or blue ink on white paper, cleaned up.",
          "Thumb impression, if your exam requires it — check whether left or right.",
          "A combined photo and signature file, which some commissions ask for as one image.",
        ],
      },
      { type: "h2", text: "Certificates" },
      {
        type: "ul",
        items: [
          "Class 10 and 12 marksheets and certificates.",
          "Degree certificate and all semester marksheets, or the provisional certificate.",
          "Category certificate (SC/ST/OBC/EWS) in the current prescribed format and within validity.",
          "PwBD certificate and, where applicable, a scribe declaration.",
          "Domicile or residence certificate for state-level exams.",
          "NOC from your employer if you are already in government service.",
        ],
      },
      { type: "h2", text: "Identity and personal details" },
      {
        type: "ul",
        items: [
          "Aadhaar and PAN.",
          "Name, parents' names and date of birth spelled exactly as on your Class 10 certificate — not as on Aadhaar if the two differ.",
          "An email address and mobile number you will keep for at least two years.",
          "Bank account details, for fee refunds where applicable.",
        ],
      },
      { type: "h2", text: "Prepare the files, not just the papers" },
      {
        type: "ol",
        items: [
          "Scan or photograph every certificate, cropped to the page, in greyscale.",
          "Save each as its own PDF under the smallest limit you have seen (usually 200 KB).",
          "Keep one folder of originals at full quality and one of resized upload copies.",
          "Name files plainly: photo.jpg, sign.jpg, class10.pdf, category.pdf.",
          "Back the folder up to cloud storage or email it to yourself.",
        ],
      },
      { type: "h2", text: "Before you click submit" },
      {
        type: "ul",
        items: [
          "Read your own name, date of birth and category twice — these are often uneditable afterwards.",
          "Save or print the confirmation page and note the registration number.",
          "Keep the fee payment receipt and transaction ID.",
          "Do not clear the browser or close the tab until you have the confirmation PDF.",
        ],
      },
      {
        type: "note",
        text: "Apply days before the deadline. Portals slow to a crawl in the final 48 hours, and a failed upload then is the most common way candidates lose an exam cycle.",
      },
    ],
    faqs: [
      {
        q: "How recent does the photograph have to be?",
        a: "Most notifications say within the last three to six months, and some require the date printed on the photo. Use the same photo across the application, admit card and verification stages.",
      },
      {
        q: "Should my name match Aadhaar or my Class 10 certificate?",
        a: "Follow the notification, but where they conflict, exam bodies almost always treat the Class 10 certificate as authoritative for name and date of birth.",
      },
    ],
  },
  {
    slug: "why-photos-should-not-be-uploaded-to-random-sites",
    title: "Why You Should Not Upload Your Photo and ID to Random Resizing Sites",
    h1: "Why you should not upload your photo and ID to random resizing sites",
    description:
      "Most online resizers send your file to a server. Here is what that means for identity documents, and how to tell whether a tool processes images on your own device.",
    published: "2026-07-27",
    updated: "2026-07-28",
    readingMinutes: 5,
    excerpt:
      "Your face, your signature and your marksheet in one folder is exactly the set someone needs to impersonate you.",
    blocks: [
      {
        type: "p",
        text: "Resizing a photo feels trivial, so it is easy not to think about where the file goes. But the files involved in an exam application — a portrait, a specimen signature, a marksheet with your name, date of birth and parents' names, sometimes an Aadhaar copy — are precisely the combination used to open accounts and take loans in someone else's name.",
      },
      { type: "h2", text: "What most tools actually do" },
      {
        type: "p",
        text: "Historically, image processing on the web meant uploading a file, processing it on a server and sending the result back. That is still how many popular resizers work. Once your file reaches a server you have no way to verify what happens to it: how long it is kept, who can read it, whether backups exist, or which country it is stored in. Sites that promise deletion after an hour are asking for trust you cannot check.",
      },
      { type: "h2", text: "The modern alternative" },
      {
        type: "p",
        text: "Browsers can now do this work themselves. Canvas, WebAssembly and the File API let a page decode, crop, resize and re-encode an image entirely on your own machine, with no network request. Everything runs in the tab, and closing it removes the data. Instant Photo Resize works this way: it has no upload endpoint at all, so there is no server copy of your photo to leak.",
      },
      { type: "h2", text: "How to tell the difference" },
      {
        type: "ul",
        items: [
          "Turn off your internet after the page loads. A local tool keeps working; an upload-based one fails.",
          "Open the browser's network tab and watch for a large POST request when you select a file.",
          "Look for a progress bar during \"upload\" — local processing has nothing to upload.",
          "Read the privacy policy for the words \"we delete your files after…\", which imply the files arrived on a server.",
        ],
      },
      { type: "h2", text: "Sensible habits" },
      {
        type: "ol",
        items: [
          "Prefer tools that work offline, or an app on your own phone.",
          "Never email or WhatsApp identity documents to a cyber café; carry them and watch the screen.",
          "Ask an operator to delete files from their machine in front of you.",
          "Keep your own documents in one place you control, and share only what a form actually needs.",
        ],
      },
      {
        type: "note",
        text: "This matters most for signatures. A photo of you is semi-public; a clean image of your signature on white paper is a forgery template.",
      },
    ],
    faqs: [
      {
        q: "Is it safe to use an online photo resizer?",
        a: "It depends entirely on whether the tool processes the file in your browser or sends it to a server. Prefer tools that work with the network disconnected, which proves nothing is uploaded.",
      },
      {
        q: "How can I check that a tool does not upload my photo?",
        a: "Load the page, disconnect from the internet, then resize your photo. If the tool still produces a result, the work happened on your device.",
      },
    ],
  },
  {
    slug: "passport-seva-photo-upload-630x810",
    title: "Passport Seva Photo Upload: Exactly 630 x 810 Pixels Under 250 KB",
    h1: "How to upload a photo and signature on Passport Seva (630 x 810 px)",
    description:
      "Passport Seva now rejects any photo that is not exactly 630 x 810 pixels and under 250 KB. Here is how to prepare the photo and the signature, and how many attempts you get.",
    published: "2026-07-28",
    updated: "2026-07-28",
    readingMinutes: 5,
    excerpt:
      "The passport portal validates an exact pixel size, not a range — 630 x 810 px, under 250 KB, and only 12 upload attempts.",
    blocks: [
      {
        type: "p",
        text: "Since the Passport Seva portal made photo and signature upload mandatory, the most common failure is not a bad photo but a file that is a few pixels off. The portal checks the dimensions exactly: 630 pixels wide by 810 pixels tall. 629 or 631 is rejected instantly, before anyone looks at the picture.",
      },
      {
        type: "image",
        src: "/guides/head-height-guide.svg",
        alt: "Photograph marked with head height and eye line proportions required for a passport application.",
        caption: "Passport Seva checks the face proportion, not just the 630 × 810 pixel size.",
        width: 820,
        height: 380,
      },
      { type: "h2", text: "The exact requirements" },
      {
        type: "table",
        head: ["Item", "Photo", "Signature"],
        rows: [
          ["Dimensions", "Exactly 630 x 810 px", "Tight rectangle around the signature"],
          ["File size", "Under 250 KB (do not go below ~10 KB)", "Under 100 KB"],
          ["Format", "JPEG", "JPEG"],
          ["Background", "Plain white, no shadows", "Plain white paper"],
          ["Framing", "Face covers about 80% of the height", "No surrounding page, no margins"],
        ],
      },
      { type: "h2", text: "Preparing the photo" },
      {
        type: "image",
        src: "/guides/print-sheet-4x6.svg",
        alt: "A 4 by 6 inch print sheet laid out with eight passport photographs and cut marks at every corner.",
        caption: "For the printed copies the police verification asks for: eight photos on one 4 × 6 print.",
        width: 620,
        height: 440,
      },
      {
        type: "ol",
        items: [
          "Take a fresh photo from at least 1.5 metres away, in even light, with the flash off and a light background.",
          "Wear dark clothes so your outline separates from the white background, and remove spectacles.",
          "Keep your head straight, forehead and both ears visible, neutral expression, eyes open.",
          "Crop inward from all four sides until your face fills roughly 80% of the frame, with only a little space above your head.",
          "Resize to exactly 630 x 810 pixels — this is not a proportional resize, so any aspect-ratio lock must be off.",
          "Save as JPEG and confirm the file is under 250 KB.",
        ],
      },
      {
        type: "note",
        text: "You get 12 upload attempts per application. After that the system blocks further uploads and you have to start a new application, so get the file right before you log in.",
      },
      { type: "h2", text: "Preparing the signature" },
      {
        type: "ul",
        items: [
          "Sign on plain white paper with a bold black or blue pen — thin ink scans faint and fails the clarity check.",
          "Photograph or scan it in good light, then crop tightly to the ink; do not upload the whole sheet.",
          "Keep the file under 100 KB in JPEG format.",
        ],
      },
      { type: "h2", text: "Things that get photos rejected" },
      {
        type: "ul",
        items: [
          "Spectacles of any kind, including frameless anti-glare lenses.",
          "Beauty filters, skin smoothing, AI-replaced backgrounds or colour correction that changes skin tone. Cropping and resizing are fine; changing your face is not.",
          "Shadows on the face or the wall behind you.",
          "A tilted head, hair over the forehead, or a cap, hijab or dark turban covering it.",
          "A square crop reused from a US visa photo — the passport portal needs a 630 x 810 portrait.",
        ],
      },
      {
        type: "p",
        text: "If you applied at a Passport Seva Kendra or Post Office PSK, no photo is pasted or uploaded at all — your photo is captured at the counter. The upload step applies to online applications.",
      },
    ],
    faqs: [
      {
        q: "What is the photo size for Passport Seva?",
        a: "Exactly 630 x 810 pixels in JPEG format, under 250 KB, on a plain white background, with your face covering about 80% of the frame.",
      },
      {
        q: "Why does the portal say my photo must be 630 x 810 pixels when it already is?",
        a: "Check the real dimensions in the file properties rather than trusting the tool you used. Many resizers keep the aspect ratio locked and produce something like 630 x 811, which the portal rejects.",
      },
      {
        q: "How many times can I upload the photo?",
        a: "Twelve attempts per application, counting the photo and the signature together. After that uploads are blocked and a new application is needed.",
      },
      {
        q: "Can I wear glasses in a passport photo?",
        a: "No. Spectacles are not accepted, including thin or anti-glare frames.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}
