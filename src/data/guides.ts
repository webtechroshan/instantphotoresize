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
      { type: "h2", text: "How to read a rejection message" },
      {
        type: "p",
        text: "Portal error text is written by developers, not by the people who set the rules, so it rarely names the real problem. A short translation table saves a lot of guesswork.",
      },
      {
        type: "table",
        head: ["What the portal says", "What it usually means", "What to change"],
        rows: [
          ["Invalid image / Invalid file", "The extension does not match the actual encoding, or the file is a renamed PNG or HEIC", "Re-save as a true JPEG"],
          ["Photo does not meet specifications", "Pixel dimensions outside the accepted range", "Resize to the exact pixels printed in the notification"],
          ["File size should be between X and Y KB", "You are under the floor or over the ceiling", "Adjust JPEG quality until the size sits mid-range"],
          ["Upload failed / Try again", "Often a network timeout on a large file, not a rule violation", "Reduce the file size and retry on a stable connection"],
          ["Face not detected", "The head is too small, tilted, or the background is patterned", "Re-crop so the head fills 70\u201380% of the height on a plain background"],
        ],
      },
      { type: "h2", text: "Prepare the photograph before you crop" },
      {
        type: "p",
        text: "Most of the problems that no editor can rescue are created at the moment the picture is taken. Five minutes here saves an hour of re-uploading.",
      },
      {
        type: "ul",
        items: [
          "Stand about 60\u201380 cm from a plain light wall, with the wall well behind you so no shadow falls on it.",
          "Face a window in daylight. Overhead room light creates dark eye sockets, and a flash creates a hard shadow behind the head.",
          "Hold the phone at eye level, not below the chin. Looking up at the camera distorts the face and is a common rejection reason.",
          "Use the rear camera. Front cameras are lower resolution and often apply smoothing that portals read as an edited image.",
          "Neutral expression, mouth closed, both ears and both shoulders visible, no cap, no tinted glasses, and no reflection on spectacle lenses.",
          "Wear a colour that contrasts with the background. A white shirt against a white wall makes the shoulder line disappear.",
        ],
      },
      { type: "h2", text: "What the KB range is really measuring" },
      {
        type: "p",
        text: "File size is the outcome of three factors: how many pixels the image has, how much detail those pixels contain, and how hard the JPEG encoder is squeezing them. Only the first is fixed by the notification. That is why two photographs at exactly 200 \u00d7 230 px can be 12 KB and 46 KB \u2014 a plain background compresses far more than a bookshelf.",
      },
      {
        type: "p",
        text: "The practical consequence: if you cannot reach the minimum size, do not scale the image up. Increase JPEG quality first, and if the picture is genuinely too plain to hold enough data, a slightly larger pixel size within the allowed range will carry it over the floor without any visible loss.",
      },
      { type: "h2", text: "Signature rejections have their own causes" },
      {
        type: "ul",
        items: [
          "Signed in pencil or a light blue pen. Use black or dark blue ink on unlined white paper.",
          "Signed too small, then enlarged \u2014 the strokes turn into soft grey blocks. Sign large, then reduce.",
          "The paper's grey tone is included, so the portal sees a grey box rather than ink. Clean the background before uploading.",
          "Capital letters instead of a running signature. Several boards explicitly reject block capitals.",
          "The signature differs from the one on the identity document you will carry to the examination hall. That is checked at the centre, not by the portal.",
        ],
      },
      { type: "h2", text: "A checklist for the last attempt" },
      {
        type: "p",
        text: "Some portals, Passport Seva among them, limit how many times you may upload. Before your final attempt, confirm all of the following at once: correct pixel dimensions; file size inside the range with a few KB of margin; true JPEG encoding; plain background; head filling most of the frame; eyes above the mid-line; file named exactly as instructed, usually photo.jpg and signature.jpg with no spaces or capital letters.",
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
        text: "For printing, work at 300 DPI on a standard paper size. A 4 × 6 inch sheet holds six 3.5 × 4.5 cm photos — two across and three down — and an A4 sheet holds thirty-six. Add thin cutting guides between them, print at \"actual size\" with scaling off, and check with a ruler before cutting the whole sheet.",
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
      { type: "h2", text: "Why print size and upload size are different problems" },
      {
        type: "p",
        text: "A printed photograph is measured in millimetres and its quality depends on DPI. An uploaded photograph is measured in pixels and its quality depends on how many of them there are. A file that prints beautifully at 35 \u00d7 45 mm may be far too large to upload, and a file that satisfies a 200 \u00d7 230 px form will print as a blurred 25 mm square. Prepare each separately rather than trying to make one file serve both.",
      },
      { type: "h2", text: "Head height: the specification nobody reads" },
      {
        type: "p",
        text: "Most passport and visa standards state not only the outer dimensions but the proportion of the frame the head must occupy. For a 35 \u00d7 45 mm photograph the head is expected to measure 32\u201336 mm from the crown of the hair to the bottom of the chin, with the eye line roughly 26\u201330 mm above the lower edge. UPSC expresses the same idea differently, asking that the face cover about 75% of the frame, and US requirements are given as a proportion of the 2 \u00d7 2 inch square.",
      },
      {
        type: "p",
        text: "If your photograph is rejected even though the dimensions are exactly right, head height is the most likely reason. Crop tighter: shoulders in, head near the top with a small margin above the hair.",
      },
      { type: "h2", text: "Converting between the systems" },
      {
        type: "p",
        text: "Two formulas cover everything. To go from a physical size to pixels, divide millimetres by 25.4 to get inches and multiply by the DPI. To go the other way, divide the pixel count by the DPI and multiply by 25.4. Rounding is fine, but round the two sides consistently so the aspect ratio does not drift \u2014 a 413 \u00d7 532 photograph is not the same shape as 413 \u00d7 531, and a strict ratio check will notice.",
      },
      {
        type: "table",
        head: ["Physical size", "At 200 DPI", "At 300 DPI", "At 600 DPI"],
        rows: [
          ["35 \u00d7 45 mm", "276 \u00d7 354 px", "413 \u00d7 531 px", "827 \u00d7 1063 px"],
          ["2 \u00d7 2 in (51 \u00d7 51 mm)", "400 \u00d7 400 px", "600 \u00d7 600 px", "1200 \u00d7 1200 px"],
          ["25 \u00d7 35 mm (PAN)", "197 \u00d7 276 px", "295 \u00d7 413 px", "591 \u00d7 827 px"],
          ["50 \u00d7 20 mm (signature)", "394 \u00d7 157 px", "591 \u00d7 236 px", "1181 \u00d7 472 px"],
        ],
      },
      { type: "h2", text: "Printing a sheet at the correct size" },
      {
        type: "p",
        text: "To get photographs that measure 35 \u00d7 45 mm with a ruler, build the sheet at print resolution \u2014 4 \u00d7 6 inches at 300 DPI is 1200 \u00d7 1800 pixels \u2014 place the copies at their true pixel size inside it, and print at 100% scale with any 'fit to page' or 'scale to fit' option switched off. That single setting is responsible for most photographs that come back from the shop 5% too small. A 4 \u00d7 6 print holds six 35 \u00d7 45 mm photographs, and A4 holds thirty-six \u2014 eight on a 4 \u00d7 6 print is only possible at the smaller 35 \u00d7 35 mm studio size.",
      },
      { type: "h2", text: "The sizes people actually search for" },
      {
        type: "ul",
        items: [
          "Passport size in cm: 3.5 \u00d7 4.5 cm in India, which is the same as 35 \u00d7 45 mm.",
          "Passport size in inches: about 1.38 \u00d7 1.77 in, though the US standard is a square 2 \u00d7 2 in.",
          "Passport size in pixels: 413 \u00d7 531 px at 300 DPI is the usual answer, but always prefer the number printed in your own form.",
          "Stamp size: 2 \u00d7 2.5 cm, used on physical forms, roughly 236 \u00d7 295 px at 300 DPI.",
          "Postcard size: 4 \u00d7 6 in, which is the paper you print a photo sheet on, not a photograph size.",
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
      { type: "h2", text: "Why compression alone fails" },
      {
        type: "p",
        text: "A 12-megapixel phone photograph contains around four thousand pixels along its longer edge and occupies three to five megabytes. Asking a JPEG encoder to represent all of that in 20 KB forces it to discard most of the fine detail, and it does so in eight-by-eight pixel blocks. The result is the familiar blotchy skin, ringing around the hair, and the smeared eyes you see on badly prepared uploads.",
      },
      {
        type: "p",
        text: "Reducing the pixel dimensions first solves the same problem from the other direction. A 200 \u00d7 230 pixel photograph contains 46,000 pixels rather than twelve million, so a moderate quality setting already produces a file in the low tens of kilobytes, and every pixel that remains keeps its detail.",
      },
      { type: "h2", text: "The order of operations that works" },
      {
        type: "ol",
        items: [
          "Crop to the required aspect ratio, keeping the head correctly framed. Never stretch.",
          "Resize to the exact pixel dimensions the form asks for.",
          "Encode as JPEG and search for the highest quality that still fits the maximum.",
          "Check the minimum. If the file is under the floor, raise quality rather than enlarging the image.",
          "Confirm the extension and the encoding match, and rename the file as instructed.",
        ],
      },
      { type: "h2", text: "Hitting a range rather than a limit" },
      {
        type: "p",
        text: "Most Indian forms specify a window: 20\u201350 KB for a photograph, 10\u201320 KB for a signature. Aim for the middle. A file at 49.6 KB against a 50 KB ceiling can fail on a portal that measures in kibibytes rather than kilobytes, and a file three kilobytes above the floor leaves no room if the portal re-encodes what you upload \u2014 some do, and the size changes on the way in.",
      },
      { type: "h2", text: "Keeping the face sharp at a small size" },
      {
        type: "ul",
        items: [
          "Crop close. A tight crop spends the available bytes on the face rather than on wall and clothing.",
          "Prefer a plain background. Detail behind you competes with your face for the same budget.",
          "Avoid heavy beautification filters \u2014 smoothing removes the texture the encoder uses to keep edges crisp, and some portals treat it as an edited photograph.",
          "Resize once. Repeatedly saving a JPEG compounds artefacts at every step.",
          "If the form allows a larger pixel size, use it: 300 \u00d7 400 px at 20 KB looks better than 200 \u00d7 230 px stretched up.",
        ],
      },
      { type: "h2", text: "Signatures and thumb impressions at 10\u201320 KB" },
      {
        type: "p",
        text: "A signature is almost entirely white, so it compresses extremely well and usually lands far under the floor. Two reliable ways to raise it: use a slightly higher JPEG quality, or keep the true pixel dimensions the form asks for rather than shrinking further. A thumb impression is the opposite case, because the ridge detail is genuinely complex \u2014 crop it tightly to the impression itself, and do not sharpen it, which inflates the file without adding information.",
      },
      { type: "h2", text: "Worked example: from a 4 MB phone photo to 20 KB" },
      {
        type: "p",
        text: "Start with a 3024 \u00d7 4032 pixel photograph occupying 4.1 MB. Crop it to the 200 : 230 ratio around the face, which throws away the room and most of the shoulders. Resize that crop to exactly 200 \u00d7 230 pixels \u2014 the file is now roughly 30 KB at high quality, because there are only 46,000 pixels left to describe. Reduce JPEG quality in small steps and watch the size: around quality 70 you land near 20 KB with no visible loss on a plain background. The whole process removes 99.5% of the original bytes and keeps every part that a verifier looks at.",
      },
      { type: "h2", text: "What 20 KB looks like at different sizes" },
      {
        type: "table",
        head: ["Pixel size", "Realistic quality at 20 KB", "Verdict"],
        rows: [
          ["200 \u00d7 230", "High, quality 70\u201380", "Clean, recommended"],
          ["300 \u00d7 400", "Medium, quality 55\u201365", "Acceptable, slight softness"],
          ["413 \u00d7 531", "Low, quality 35\u201345", "Visible blockiness around the eyes"],
          ["1000 \u00d7 1200", "Very low", "Unusable, will be rejected on appearance"],
        ],
      },
      { type: "h2", text: "Frequent mistakes" },
      {
        type: "ul",
        items: [
          "Using a screenshot of a photograph. Screenshots are PNG, low quality, and often the wrong shape.",
          "Renaming a PNG or HEIC file to .jpg. The portal reads the file's contents, not its name.",
          "Resizing to 20 KB and then cropping, which changes the size again.",
          "Uploading from a chat app, where the picture has already been compressed once and is degraded before you start.",
          "Sharpening after resizing. It inflates the file and makes JPEG artefacts more obvious, not less.",
        ],
      },
      { type: "h2", text: "If the form allows 50 KB, use it" },
      {
        type: "p",
        text: "People often compress far below what is needed because a smaller number feels safer. It is not: a photograph at the top of the range carries more detail, and there is no benefit to being at 8 KB when the rules allow 50. Aim for roughly the middle of the permitted window, which leaves margin in both directions if the portal re-encodes the file on upload.",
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
      { type: "h2", text: "Sign it properly before you photograph it" },
      {
        type: "ul",
        items: [
          "Use unlined white A4 paper, not a notebook page. Faint blue rules are picked up as ink.",
          "Use a black or dark blue gel or ball pen. A thin pencil line disappears when the background is removed.",
          "Sign large \u2014 around 8\u201310 cm wide. Reducing a large signature keeps the strokes smooth; enlarging a small one turns them into grey mush.",
          "Sign the way you sign your identity documents. The examination centre compares them by eye.",
          "Do not sign in capital letters unless the notification asks for it; several boards reject block capitals outright.",
        ],
      },
      { type: "h2", text: "Photographing or scanning it" },
      {
        type: "p",
        text: "A scanner at 300 DPI in colour is ideal, but a phone camera in daylight is good enough. Lay the paper flat on a dark surface, hold the phone parallel to the page rather than at an angle, and let daylight fall across the paper from the side so no shadow of your hand or phone lands on the signature. Photograph the whole sheet, then crop; filling the frame with the signature usually introduces perspective distortion.",
      },
      { type: "h2", text: "What cleaning actually does" },
      {
        type: "p",
        text: "A cleaner examines the brightness of each pixel. Pixels lighter than a threshold are treated as paper and turned white or fully transparent; darker pixels are treated as ink and pushed towards a solid colour. That is why the sensitivity control matters: too low and the paper's grey tint survives as a dirty cast, too high and the thin ends of the strokes vanish. Adjust until the background is clean but the whole signature is still continuous.",
      },
      {
        type: "p",
        text: "Transparent PNG is right when you are placing the signature onto a document or a PDF, because whatever is underneath shows through. White-background JPEG is right for an exam upload, since forms that ask for a JPEG will reject a PNG and some portals render transparency as black.",
      },
      { type: "h2", text: "Meeting the required dimensions" },
      {
        type: "p",
        text: "Signature boxes are wide rather than tall, and boards state the shape in millimetres more often than in pixels: 4.0 \u00d7 2.0 cm for SSC, 50 \u00d7 20 mm for RRB, 80 \u00d7 35 mm for CAT, 3.5 \u00d7 1.5 cm for CTET. Convert at the DPI the notification mentions, or at 200\u2013300 DPI if it does not, and crop the cleaned signature to that ratio rather than squashing it. Trimming the empty margin first makes the signature fill the box, which is exactly what a verifier wants to see.",
      },
      { type: "h2", text: "Special cases worth knowing" },
      {
        type: "ul",
        items: [
          "UPSC has asked for three signatures stacked vertically in one image. Sign three times on the same sheet, then crop them together.",
          "Some state boards want a Hindi and an English signature, and a separate handwritten declaration in your own hand.",
          "Thumb impressions use the same workflow with a blue or black stamp pad; press once, do not roll, and crop tightly.",
          "A few portals capture the signature live on a tablet at the centre, in which case no upload is needed at all.",
        ],
      },
      { type: "h2", text: "Drawing a signature instead of photographing one" },
      {
        type: "p",
        text: "If you have no printer, no scanner and no clean paper, drawing directly on a touchscreen with a finger or stylus is a legitimate alternative for an upload \u2014 the result is already clean, transparent and the exact shape you need. Two cautions: a finger-drawn signature rarely matches a pen signature closely, and for anything that will be compared with an identity document, or for a passport application, use pen and paper instead.",
      },
      { type: "h2", text: "Placing a signature on a document or PDF" },
      {
        type: "p",
        text: "For a form you must sign and send back, use the transparent PNG. Position it over the signature line, size it so it sits within the line rather than crossing printed text, and keep it at a natural scale \u2014 a signature stretched across half the page looks forged. If a date is required, type it in the date field rather than drawing it, so it stays legible. Save the result as a PDF so the signature cannot be moved by the recipient.",
      },
      { type: "h2", text: "Checking a signature file before you upload it" },
      {
        type: "ol",
        items: [
          "Open it at 100% and confirm every stroke is continuous, with no gaps where the cleaner cut a light line.",
          "Confirm the background is truly white or truly transparent, not pale grey.",
          "Check the pixel dimensions and file size against the notification's range.",
          "Confirm the format: JPEG where a JPEG is asked for, PNG only where transparency is wanted.",
          "View it on a white page and on a dark page. Transparency problems become obvious against dark.",
        ],
      },
      { type: "h2", text: "Why an over-cleaned signature is worse than a slightly grey one" },
      {
        type: "p",
        text: "Pushing sensitivity too high erases the thin start and finish of each stroke, which is exactly the part a verifier uses to judge whether two signatures were written by the same hand. If you have to choose, leave a faint trace of paper tone rather than losing the tapering ends. A well-cleaned signature should look like ink on white paper, not like a stencil.",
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
      {
        type: "image",
        src: "/guides/pdf-compression.svg",
        alt: "Three versions of the same scanned certificate: 600 DPI colour at 8.4 MB, 200 DPI greyscale at 240 KB, and a blurred 72 DPI version at 40 KB.",
        caption: "There is a floor as well as a ceiling: 200 DPI greyscale is small enough to upload and still fully readable.",
        width: 880,
        height: 330,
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
      { type: "h2", text: "Find out what is making the PDF heavy" },
      {
        type: "p",
        text: "There are two kinds of large PDF, and they need opposite treatments. A PDF produced by scanning contains a photograph of every page, and its size is almost entirely image data. A PDF exported from a document contains text and vector drawing instructions, and it is usually small already unless somebody pasted photographs into it. If your ten-page document is 12 MB, it is scanned; if it is 300 KB, it is text.",
      },
      { type: "h2", text: "Reducing a scanned document" },
      {
        type: "ol",
        items: [
          "Rasterise at a sensible resolution. 150 DPI is legible on screen and in print for verification purposes; 300 DPI doubles the size for detail nobody will inspect.",
          "Convert page images to JPEG with a moderate quality rather than storing them losslessly.",
          "Use greyscale for text-only pages. Colour triples the data for no benefit unless there is a coloured seal or signature.",
          "Remove blank pages and the back of every page the form does not ask for.",
          "Crop the black border a scanner adds; it is pure data with no information in it.",
        ],
      },
      { type: "h2", text: "Reducing a text PDF" },
      {
        type: "p",
        text: "If the file is a text PDF and still too large, the culprit is nearly always embedded images or embedded fonts. Re-export it from the original application with image quality set to screen or 150 DPI. Rasterising a text PDF works, but it destroys the selectable text and makes the document look worse, so treat it as a last resort \u2014 and never do it to a document somebody will need to search or copy from.",
      },
      { type: "h2", text: "Hitting a specific KB target" },
      {
        type: "p",
        text: "Portals commonly ask for under 200 KB, 300 KB or 500 KB for a certificate, and 1\u20132 MB for a set of documents. Work down in steps rather than jumping to the smallest possible setting: try 150 DPI at good quality, measure, then reduce quality before reducing DPI. Legibility of a marksheet matters more than the last twenty kilobytes, and a document that cannot be read is rejected just as surely as one that is too big.",
      },
      { type: "h2", text: "If the portal will not accept a PDF at all" },
      {
        type: "p",
        text: "Some forms want a single JPEG per document. Convert each page to an image, upload the required page, and keep the multi-page PDF for your own records. The reverse also happens \u2014 a form wanting one PDF where you have several photographs \u2014 in which case combine the images into a single PDF in the order the form lists them, then compress the result.",
      },
      {
        type: "ul",
        items: [
          "Keep the original scan. Every reduction is irreversible, and the verification stage may ask for a clearer copy.",
          "Name files as the portal instructs: 10th_marksheet.pdf, not Scan_20260728 (1).pdf.",
          "Check the page count as well as the size. Portals often cap both.",
          "Open the compressed file at 100% and read the smallest text before you submit it.",
        ],
      },
      { type: "h2", text: "Scanning settings that avoid the problem entirely" },
      {
        type: "p",
        text: "Most oversized PDFs are created at the scanner. A marksheet scanned in colour at 600 DPI arrives as 8 MB per page and contains no more usable information than the same page at 200 DPI in greyscale, which is under 300 KB. If you are using a phone scanning app, choose the document mode rather than the photo mode, let it detect the page edges, and check that the output setting is PDF rather than a set of full-resolution images wrapped in a PDF.",
      },
      { type: "h2", text: "Multi-document uploads" },
      {
        type: "ul",
        items: [
          "Combine only what the form asks to be combined. A portal expecting one certificate per field will reject a merged bundle.",
          "Keep the order the form lists, and put the page that shows your name and number first.",
          "Check the total as well as each file. Many portals cap the whole application, not just one upload.",
          "Where both sides of a document are needed, join them onto one page instead of submitting two files.",
        ],
      },
      { type: "h2", text: "Quality thresholds to respect" },
      {
        type: "p",
        text: "There is a floor below which a document stops being a document. Text should remain readable at 100% zoom without guessing; a seal or stamp should stay identifiable; a handwritten remark should still be legible. If reaching the KB limit costs any of those, reduce the page count or split the upload instead, and if the portal genuinely cannot accept a legible file, prepare a clean greyscale scan at 150 DPI rather than crushing a colour scan.",
      },
      { type: "h2", text: "Before you submit" },
      {
        type: "ol",
        items: [
          "Open the compressed PDF, not the original, and read the smallest text on every page.",
          "Confirm the page count, the rotation of each page, and that no page is upside down.",
          "Confirm the file name follows any naming rule in the notification.",
          "Keep the uncompressed original for the verification stage.",
        ],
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
      { type: "h2", text: "DPI is metadata, not quality" },
      {
        type: "p",
        text: "A JPEG stores a grid of pixels and, separately, a note saying how densely those pixels are meant to be printed. Changing that note does not add or remove a single pixel. A 600 \u00d7 600 pixel photograph tagged at 72 DPI and the same photograph tagged at 300 DPI look identical on screen and occupy the same number of kilobytes; they differ only in how large they come out of a printer, and in what a portal reads when it inspects the file.",
      },
      {
        type: "p",
        text: "This is why 'set my photo to 300 DPI' is two different requests. If the form is checking the metadata, the tag must say 300 and nothing else needs to change. If the form wants print-quality detail, the pixel count itself has to be large enough, and re-tagging a small image achieves nothing.",
      },
      { type: "h2", text: "When DPI genuinely matters" },
      {
        type: "ul",
        items: [
          "Printing. At 300 DPI a 35 \u00d7 45 mm photograph needs 413 \u00d7 531 pixels. Supply fewer and the print is visibly soft.",
          "Forms that state a DPI. Some portals read the JFIF density field and reject anything below the stated figure, even when the pixels are correct.",
          "Scanned documents. Scanning at 150 DPI keeps a marksheet readable at a sensible file size; 600 DPI multiplies the size sixteen-fold over 150 for no verification benefit.",
          "Signature boxes specified in millimetres. Without a DPI you cannot convert millimetres into a pixel count at all.",
        ],
      },
      { type: "h2", text: "When DPI is irrelevant" },
      {
        type: "p",
        text: "For a photograph that will only ever be viewed on a screen \u2014 an upload the portal displays next to your application, a profile picture, an image inside an email \u2014 the pixel dimensions are the whole story. Screens have their own fixed pixel density and ignore the tag completely. Chasing DPI here is wasted effort, and raising it while keeping the same pixels can only make the file misleading, not better.",
      },
      { type: "h2", text: "Choosing a DPI in practice" },
      {
        type: "table",
        head: ["Purpose", "Use", "Why"],
        rows: [
          ["Online form upload", "200\u2013300 DPI", "Matches what most Indian notifications state"],
          ["Printed passport photographs", "300 DPI", "Sharp at actual size without an unmanageable file"],
          ["Print-shop photo sheet", "300\u2013600 DPI", "Cutting and lamination survive close inspection"],
          ["Scanned certificate", "150\u2013200 DPI", "Readable text at a size portals accept"],
          ["Screen only", "Any", "The tag is ignored; only pixels matter"],
        ],
      },
      { type: "h2", text: "Checking and setting the value" },
      {
        type: "p",
        text: "Windows shows the value under Properties \u2192 Details as horizontal and vertical resolution; macOS shows it in Preview's inspector. A file created by a phone camera usually reports 72 DPI regardless of how detailed it is, which alarms people unnecessarily \u2014 the pixel count is what makes it usable. If a portal insists on a figure, re-save the file with the density field written correctly rather than resampling the image, so no detail is lost in the process.",
      },
      { type: "h2", text: "The one formula to remember" },
      {
        type: "p",
        text: "Pixels = millimetres \u00f7 25.4 \u00d7 DPI, and millimetres = pixels \u00f7 DPI \u00d7 25.4. Every conversion in every notification comes out of those two lines: 35 mm at 300 DPI is 413 pixels; 200 pixels at 200 DPI is 25.4 mm. If a form gives you both a physical size and a pixel size that disagree with each other at any sensible DPI, follow the pixel size, because that is what the upload check measures.",
      },
      { type: "h2", text: "PPI, DPI and the confusion between them" },
      {
        type: "p",
        text: "Strictly, DPI describes ink dots on paper and PPI describes pixels in an image, but notifications and software use DPI for both, and so does this guide. What matters is that the number links a pixel count to a physical measurement: without it, '35 mm wide' and '413 pixels wide' are not comparable statements. When a form gives you a size in millimetres and no DPI, assume 300 for a photograph and 200 for a signature unless the file size limit makes that impossible.",
      },
      { type: "h2", text: "What happens when you change DPI in an editor" },
      {
        type: "ul",
        items: [
          "Changing DPI with resampling switched off: the pixels stay identical, the print size changes. The file size does not move.",
          "Changing DPI with resampling switched on: the editor invents or discards pixels to keep the print size, and the file size changes. This is a resize, not a re-tag.",
          "Increasing DPI on a small image with resampling: nothing is gained. The detail was never captured, and upscaling only produces softer pixels.",
        ],
      },
      { type: "h2", text: "Printing at true size" },
      {
        type: "p",
        text: "To hold a photograph against a ruler and measure 35 \u00d7 45 mm, three things must all be right: the pixel count must match the DPI you intend to print at, the file must carry that DPI, and the print dialogue must be set to 100% with any scale-to-fit option off. If any one is wrong the result is a few per cent out, which is enough for a strict counter clerk to refuse it.",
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
      {
        type: "image",
        src: "/guides/document-checklist.svg",
        alt: "Checklist of prepared files: full-resolution photograph, 35 by 45 millimetre photo, cleaned signature, thumb impression, certificates as PDFs and a joined identity document.",
        caption: "Prepare this small library once and every later application takes minutes.",
        width: 860,
        height: 360,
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
      { type: "h2", text: "Prepare the files once, reuse them all season" },
      {
        type: "p",
        text: "Recruitment calendars overlap, and most boards want the same handful of files in slightly different sizes. Preparing a small library before the first form opens turns each later application into a ten-minute job instead of an hour of hunting and re-cropping. Keep one folder per candidate with the originals at full resolution, and a sub-folder of prepared versions named by exam.",
      },
      {
        type: "ul",
        items: [
          "Photograph, full resolution, plain background, taken within the last three to six months.",
          "Photograph cropped to 35 \u00d7 45 mm and to a square, at 300 DPI.",
          "Signature on white paper, cleaned, both as a transparent PNG and as a white-background JPEG.",
          "Thumb impression, cleaned, tightly cropped.",
          "Photograph with the name and date printed below it, which several boards now require.",
          "Class 10 and 12 marksheets and certificates, degree certificate, and any category or disability certificate, each as a single PDF under 300 KB.",
          "Identity document \u2014 Aadhaar, PAN, driving licence or passport \u2014 front and back joined into one image.",
        ],
      },
      { type: "h2", text: "What to check on the day the form opens" },
      {
        type: "ol",
        items: [
          "Download the notification and read the photograph and signature section in full, not the summary on a coaching website.",
          "Note the pixel dimensions, KB range, format, DPI and any file-naming rule.",
          "Note whether the board captures the photograph live by webcam, in which case no file is needed.",
          "Check whether the photograph must carry your name and the date, and in which position.",
          "Check the number of upload attempts allowed, then prepare everything before your first attempt.",
          "Fill the form in one sitting on a laptop where possible; mobile browsers time out mid-upload more often.",
        ],
      },
      { type: "h2", text: "Details that cause rejection after submission" },
      {
        type: "p",
        text: "A file can pass the upload check and still cause trouble later. Boards compare the photograph on your application with the person at the examination centre and with the identity document you carry, so a photograph more than six months old, one taken with a different hairstyle and beard, or one where a cap or tinted glasses hide the face, can lead to a challenge at the door. The same applies to a signature that does not resemble the one on your Aadhaar card.",
      },
      { type: "h2", text: "Keep records for the whole cycle" },
      {
        type: "p",
        text: "After submitting, save the registration number, the confirmation page as a PDF, the fee receipt, and copies of every file exactly as uploaded. The admit card stage often asks for the same photograph, document verification asks for the originals, and joining formalities can ask for both again months later. Keeping the uploaded versions removes any risk of a mismatch, which is a real reason candidates lose offers at the last stage.",
      },
      { type: "h2", text: "A folder structure that survives the season" },
      {
        type: "p",
        text: "Keep one folder named with the candidate's name, containing three sub-folders: originals, prepared, and submitted. Originals hold the full-resolution photograph, the signature sheet scan and every certificate as scanned. Prepared holds exam-specific versions named like ssc-cgl-photo-200x230-34kb.jpg, so you can see at a glance what a file is without opening it. Submitted holds a copy of exactly what each portal received, plus the confirmation PDF and fee receipt, in a sub-folder per exam.",
      },
      { type: "h2", text: "What to keep on your phone versus your computer" },
      {
        type: "p",
        text: "Forms are increasingly filled on phones, and a prepared photograph and signature on the phone saves the day when a window closes at midnight. Keep only the prepared versions there, not the whole document library, and avoid leaving copies in a chat app's media folder where they are backed up to a third-party cloud. On a shared or cyber-caf\u00e9 computer, work from a pen drive and delete the downloads folder before you leave \u2014 the most common way an identity document leaks is not a hack but a forgotten file.",
      },
      { type: "h2", text: "Two weeks before the examination" },
      {
        type: "ol",
        items: [
          "Download the admit card as soon as it appears and check that the photograph on it is yours and is clear.",
          "Print two copies on plain paper, and carry the identity document named on the admit card.",
          "Carry two spare printed photographs matching the uploaded one; centres occasionally ask for one.",
          "Confirm the signature on your identity document resembles the one you uploaded.",
        ],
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
      {
        type: "image",
        src: "/guides/local-vs-server.svg",
        alt: "Comparison of a photo processed on the user's own device against a photo uploaded to an unknown server with logs.",
        caption: "The difference that matters: a local tool keeps working with the internet switched off, because nothing is ever sent.",
        width: 880,
        height: 320,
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
      { type: "h2", text: "What an identity photograph is worth" },
      {
        type: "p",
        text: "A passport photograph, a signature image and a marksheet are the three ingredients of a convincing forged application. A signature in a clean transparent PNG is particularly valuable, because it can be placed on any document. When you upload those files to a website that processes them on a server, you are trusting an unknown operator with material that is useful to somebody else for years \u2014 a photograph does not expire and a signature cannot be changed.",
      },
      { type: "h2", text: "The questions worth asking about any tool" },
      {
        type: "ul",
        items: [
          "Does the file leave the device at all? If processing happens in the browser, you can confirm it in the network inspector: no request should carry the image.",
          "If it is uploaded, how long is it kept, and who can read it? 'Deleted after one hour' is a promise, not a mechanism.",
          "Is there a privacy policy that names the operator, or only a generic page with no company behind it?",
          "Does the site need an account, a phone number or a payment for something that is technically free? That is a data-collection business, not a utility.",
          "Does it produce a public link to your output? Shareable URLs to identity documents have been indexed by search engines more than once.",
        ],
      },
      { type: "h2", text: "How to tell local processing from an upload" },
      {
        type: "p",
        text: "Open the browser's developer tools, switch to the network tab, and use the tool. A local tool shows no outgoing request when you select the file and none when you download the result; the download appears as a blob URL. A server tool shows a POST carrying several megabytes. The same check works on a phone using desktop mode. Another sign: a genuinely local tool keeps working after you disconnect from the internet.",
      },
      { type: "h2", text: "Practical habits that cost nothing" },
      {
        type: "ol",
        items: [
          "Prefer tools that process files on your device, and verify the claim rather than believing it.",
          "Never email or message identity documents in a group chat; forwarded copies outlive the conversation.",
          "Watermark or mask what you can. Blur the Aadhaar number when a form only needs the address page.",
          "Use a solid block, not a light blur, when hiding a number \u2014 weak blurring on a known digit layout can sometimes be reversed.",
          "Keep prepared files in one folder on your own device and delete stray copies from the downloads folder.",
          "Apply on official portals only, and check the domain before uploading anything or paying a fee.",
        ],
      },
      { type: "h2", text: "If a document has already been exposed" },
      {
        type: "p",
        text: "You cannot recall a file, but you can reduce what it enables. Lock your Aadhaar biometrics through the UIDAI portal, watch for unexpected credit enquiries, and if a signature image has been leaked, mention it if you are ever asked about a document you did not sign. Above all, do not let the loss push you into paying a 'removal service' \u2014 those are almost always a second fraud on the same person.",
      },
      { type: "h2", text: "How to mask a document safely" },
      {
        type: "p",
        text: "Forms frequently need only part of a document \u2014 the address side of an Aadhaar card, a marksheet without the number. Masking is safer than sending everything, but weak masking is worse than none because it looks safe while remaining reversible. Use a solid opaque block over the digits, not a light blur and not a coloured highlight; both leave the underlying shapes recoverable, and a twelve-digit layout is easy to reconstruct from partial information. Save the masked version as a new file so the original is never overwritten.",
      },
      { type: "h2", text: "Cyber caf\u00e9s and shared computers" },
      {
        type: "ul",
        items: [
          "Never let an operator keep your files 'for next time'; that folder outlives your application.",
          "Use a private window, and sign out of every account before leaving.",
          "Delete the downloads folder and the recycle bin, and unplug your pen drive yourself.",
          "Watch the screen while your documents are open, and pay by cash or UPI rather than saving a card.",
        ],
      },
      { type: "h2", text: "Choosing between convenience and exposure" },
      {
        type: "p",
        text: "Local, browser-based processing exists precisely so that the convenience of an online tool does not require the exposure of an upload. It is not a marketing claim you have to accept on faith \u2014 disconnect from the internet and try the tool again. If it still crops, resizes and downloads your file, nothing was ever sent anywhere, and that is the standard worth holding every photo tool to.",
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
        alt: "A 4 by 6 inch print sheet laid out with six passport photographs and cut marks at every corner.",
        caption: "For the printed copies the police verification asks for: six 35 × 45 mm photos on one 4 × 6 print.",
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
      { type: "h2", text: "The exact specification" },
      {
        type: "table",
        head: ["Requirement", "Photograph", "Signature"],
        rows: [
          ["Pixel size", "630 \u00d7 810 px", "As displayed in the portal's box"],
          ["Maximum file size", "250 KB", "100 KB"],
          ["Format", "JPEG", "JPEG"],
          ["Face proportion", "Around 75\u201380% of the frame", "\u2014"],
          ["Background", "Plain white or very light", "Plain white paper"],
          ["Other", "No spectacles, no cap, neutral expression, both ears visible", "Black or dark blue ink, no capitals"],
        ],
      },
      {
        type: "p",
        text: "The 630 \u00d7 810 pixel size is a 7:9 ratio, which is close to but not the same as 35 \u00d7 45 mm. Crop to the ratio the portal asks for rather than reusing a photograph prepared for an examination form, or the automatic check will trim your face.",
      },
      { type: "h2", text: "Twelve attempts, and why that matters" },
      {
        type: "p",
        text: "A passport application allows a limited number of upload attempts \u2014 commonly twelve \u2014 after which the application has to be restarted. Prepare and verify the file before your first attempt: confirm the exact pixel size, confirm the file is under 250 KB with margin, and open the file at full size to check that the crown of the hair and the chin are both inside the frame. Treat the portal as the last step, not as the place to experiment.",
      },
      { type: "h2", text: "Taking a photograph that passes" },
      {
        type: "ul",
        items: [
          "Plain white wall, stand 60\u201380 cm in front of it, side daylight, no flash.",
          "Camera at eye level, phone parallel to your face, rear camera.",
          "Remove spectacles entirely. Passport rules are stricter than examination rules on this point.",
          "Neutral expression with the mouth closed; a smile that shows teeth is frequently rejected.",
          "Both ears and the full shoulder line visible; hair tucked back from the face.",
          "No uniform, no cap, and no jewellery that obscures the face outline.",
        ],
      },
      { type: "h2", text: "The signature" },
      {
        type: "p",
        text: "Sign on unlined white paper with black or dark blue ink, photograph or scan it, clean the paper tone away, trim the empty margin, and save as a JPEG under 100 KB. Use the same signature you use on your existing identity documents, because police verification compares them. Block capitals and a printed name are not accepted as a signature.",
      },
      { type: "h2", text: "Photographs for police verification and the printed application" },
      {
        type: "p",
        text: "Separately from the upload, the application and police verification stage typically ask for physical photographs, often four to eight copies at 35 \u00d7 45 mm on matte paper. Build a 4 \u00d7 6 inch sheet at 300 DPI \u2014 six copies fit at this size \u2014 with cut marks, print it at 100% scale, and carry the sheet uncut so the verification officer can take what is needed. Use the same photograph you uploaded \u2014 a different picture at this stage invites questions.",
      },
      { type: "h2", text: "Common reasons a passport photo is refused" },
      {
        type: "ol",
        items: [
          "Wrong pixel size, because a file prepared for an exam form was reused.",
          "Face too small in the frame after a loose crop.",
          "Shadow on the wall behind the head, from a flash or an overhead light.",
          "Spectacles, a reflection on the lenses, or a fringe covering an eyebrow.",
          "A photograph older than six months, or one that no longer resembles the applicant.",
          "A signature photographed with grey paper tone left in, so the portal sees a grey rectangle.",
        ],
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
