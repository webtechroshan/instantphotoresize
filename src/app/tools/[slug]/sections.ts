/** Long-form body copy for each tool page, kept separate from the HowTo/FAQ data. */
export interface ToolSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export const TOOL_SECTIONS: Record<string, ToolSection[]> = {
  "passport-photo-maker": [
    {
      heading: "One photograph, two different jobs",
      paragraphs: [
        "A passport photograph is asked for in two forms that have nothing to do with each other. An online application wants a digital file at an exact pixel size under a file-size limit — Passport Seva, for instance, validates 630 × 810 pixels under 250 KB. A physical application, police verification or a school form wants prints that measure 35 × 45 mm against a ruler. This tool produces both from the same crop, so the face, framing and background stay identical across every copy you hand in.",
        "The size list covers the standards people actually need: India 35 × 45 mm, Passport Seva's pixel size, US visa and OCI 2 × 2 inches, Canada 50 × 70 mm, Schengen and UK 35 × 45 mm, and the common Indian examination sizes. You can also enter your own millimetres when a notification states something unusual.",
      ],
    },
    {
      heading: "Why the head-height guide matters",
      paragraphs: [
        "Most rejections of a correctly sized photograph come down to framing. Passport and visa standards specify how much of the frame the head must occupy — roughly 32 to 36 mm of a 45 mm frame, with the eye line above the middle — and UPSC states the same idea as 'the face should cover about 75 per cent of the photograph'. The dashed oval and eye line in the cropper show you that target directly, so you are not guessing from the outer dimensions alone.",
      ],
    },
    {
      heading: "Printing the sheet so the photographs come out true to size",
      bullets: [
        "The sheet is generated at real physical dimensions: 4 × 6 inches at 300 DPI is 1200 × 1800 pixels.",
        "Print at 100 per cent or 'actual size'. Any 'fit to page' or 'shrink to fit' option makes every photograph a few per cent small.",
        "Cut marks are placed at each corner so a photo shop or a pair of scissors can follow them.",
        "A 4 × 6 print holds six 35 × 45 mm photographs — two across, three down; A4 holds 36 of them.",
        "Ask for matte paper if the photographs will be stamped or signed across.",
      ],
    },
    {
      heading: "What the tool cannot decide for you",
      paragraphs: [
        "Cropping, sizing, background colour and layout are handled here. Whether the photograph itself is acceptable is not: it must be recent, front-facing, with a neutral expression, no cap, no tinted glasses, no filters, and — for a passport — no spectacles at all. The issuing authority always has the final say, so read your own notification before you print twenty copies.",
      ],
    },
  ],
  "resize-image-kb": [
    {
      heading: "Why a KB limit is harder than it looks",
      paragraphs: [
        "File size is not a setting inside a photograph; it is the result of how many pixels it has, how much detail those pixels contain and how hard the JPEG encoder is squeezing. That is why two photographs at the same pixel size can be 12 KB and 46 KB — a plain wall compresses far more than a bookshelf. Rather than making you guess at a quality slider, this tool searches for the highest quality that still fits the limit you typed, and reports the size it achieved before you download anything.",
      ],
    },
    {
      heading: "Minimums matter as much as maximums",
      paragraphs: [
        "Indian forms usually state a window: 20 to 50 KB for a photograph, 10 to 20 KB for a signature. A file at 6 KB is rejected exactly as firmly as one at 6 MB, and this trips up people who compress as hard as they can 'to be safe'. Enter the minimum as well and the file is raised above the floor without changing how the picture looks.",
      ],
    },
    {
      heading: "Get the pixels right first",
      bullets: [
        "Leave the pixel reduction enabled unless your form demands the original dimensions — it removes most of the file size with no visible loss.",
        "Aim for the middle of the permitted range, so there is margin if the portal re-encodes your upload.",
        "Do not compress a file twice. Start from the original photograph each time.",
        "Screenshots and images forwarded through chat apps are already degraded; use the camera original.",
        "Check the extension the form wants. A PNG renamed to .jpg fails the portal's own check.",
      ],
    },
    {
      heading: "Common targets",
      paragraphs: [
        "20 KB and 50 KB cover most examination photographs, 10 to 20 KB most signatures, 100 KB and 200 KB most certificates and identity documents, and 250 KB is the Passport Seva photograph limit. The presets are there for those, and the free field is there for the notification that asks for something odd like 35 KB.",
      ],
    },
  ],
  "resize-image-pixel": [
    {
      heading: "Pixels, centimetres and the DPI that connects them",
      paragraphs: [
        "Notifications state sizes in whichever unit the writer preferred: SSC in centimetres, IBPS in pixels, RRB in millimetres, some visa pages in inches. They are all the same measurement seen through a DPI value — pixels equal millimetres divided by 25.4 multiplied by DPI. Choose your unit, type the numbers from your own form, set the DPI if you are working physically, and the output lands on exactly those pixels rather than one or two off, which strict ratio checks notice.",
      ],
    },
    {
      heading: "When to unlock the aspect ratio",
      paragraphs: [
        "Keeping the ratio locked protects the shape of a face, and it is the right default. Unlock it only when the target shape genuinely differs from the source and you have already cropped — stretching a face to fit a signature box produces an image that passes the size check and looks wrong to every human who sees it. The safer sequence is to crop to the required ratio first, then resize to the exact pixels.",
      ],
    },
    {
      heading: "Sizes people ask for most",
      bullets: [
        "200 × 230 px — IBPS, SBI, RBI and most bank examination photographs.",
        "413 × 531 px — 35 × 45 mm at 300 DPI, the usual answer to 'passport size in pixels'.",
        "276 × 354 px — 35 × 45 mm at 200 DPI, which SSC's specification works out to.",
        "600 × 600 px — a US visa photograph at 300 DPI.",
        "630 × 810 px — the Passport Seva upload size.",
        "140 × 60 px and 591 × 236 px — bank and railway signature boxes.",
      ],
    },
    {
      heading: "Enlarging versus reducing",
      paragraphs: [
        "Reducing pixels is safe: detail is discarded and the picture stays sharp. Enlarging invents pixels, so a small photograph blown up to a large frame looks soft no matter which tool does it. If your form needs more pixels than your photograph has, retake it rather than upscaling, and if you must upscale, keep the increase modest and add a little sharpening.",
      ],
    },
  ],
  "compress-image": [
    {
      heading: "Two ways to compress, and when to use each",
      paragraphs: [
        "A quality slider is right when you want the smallest sensible file and do not have a hard limit: for email attachments, website images or archiving a folder of scans. A per-file KB target is right when a form states a maximum, because you need certainty rather than an estimate. This tool offers both, and applies the choice to every file you drop in, so a folder of forty photographs comes back as one ZIP.",
      ],
    },
    {
      heading: "How much you can expect to save",
      bullets: [
        "A phone photograph at full resolution: typically 70 to 90 per cent smaller at a quality setting nobody can see.",
        "A screenshot: PNG to JPEG conversion alone often halves it.",
        "An already-compressed image from a chat app: little left to save, and quality drops quickly.",
        "A scanned document: reduce the pixel dimensions rather than the quality, or the text goes fuzzy first.",
      ],
    },
    {
      heading: "Formats and transparency",
      paragraphs: [
        "JPEG is the right choice for photographs and the only choice most forms accept. PNG is right for a signature with transparency or a graphic with flat colour, and it compresses badly for photographs. WEBP is smaller than both at the same quality but is still rejected by many government portals, so use it for your website rather than for an application.",
      ],
    },
    {
      heading: "Nothing is uploaded",
      paragraphs: [
        "Compression runs inside your browser using the device's own image pipeline, which is why a folder of forty files does not need a fast connection and why the tool keeps working with the network switched off. No copy of any file is sent to a server, which matters when the folder happens to contain marksheets and identity documents.",
      ],
    },
  ],
  "crop-image": [
    {
      heading: "Crop before you resize, always",
      paragraphs: [
        "Cropping decides what is in the picture; resizing decides how many pixels describe it. Doing them in the wrong order is the most common way people end up with a squashed face or a photograph that fails a ratio check. Frame the subject here first, lock the ratio your form needs, and only then set the exact pixel size and file-size limit.",
      ],
    },
    {
      heading: "The ratios worth knowing",
      bullets: [
        "7:9 — the 35 × 45 mm passport and examination photograph shape, and Passport Seva's 630 × 810.",
        "1:1 — a US visa photograph, and every social profile picture.",
        "5:2 — the wide box most signature specifications work out to.",
        "4:3 and 16:9 — presentation, video thumbnail and website use.",
        "Free crop — for trimming a scan, a marksheet or a signature sheet down to the useful area.",
      ],
    },
    {
      heading: "Framing a face for an application",
      paragraphs: [
        "Put the head near the top of the box with a small margin above the hair, include the shoulder line, and keep the eyes above the halfway mark. That single arrangement satisfies most head-height rules without measuring anything. Avoid the two extremes: a full-body shot where the face is a few dozen pixels wide, and a crop so tight that the crown of the head or the chin is cut off — both are rejected by automated face checks.",
      ],
    },
    {
      heading: "Cropping documents and identity cards",
      paragraphs: [
        "For a scan, crop away the dark border a scanner adds and any surrounding desk, because that area is pure file size with no information in it. Keep the whole page including its edges when a verifier will want to see that nothing was trimmed, and use the free crop rather than a locked ratio, since documents are not a standard shape.",
      ],
    },
  ],
  "increase-image-size": [
    {
      heading: "Two very different meanings of 'increase size'",
      paragraphs: [
        "Sometimes an image needs more pixels — a form asks for 600 × 800 and your photograph is 300 × 400. Sometimes the pixels are fine and the file is simply under the form's minimum KB. These are opposite problems, and this tool handles both: an upscale of up to four times with sharpening for the first, and a size increase that leaves the picture visually unchanged for the second.",
      ],
    },
    {
      heading: "Honest expectations about upscaling",
      paragraphs: [
        "No tool can recover detail that was never captured. Upscaling estimates the new pixels from the ones around them, so the result is larger and slightly softer than the original, and sharpening only makes the estimate look crisper. Doubling is usually invisible in an application photograph; quadrupling a small, blurry image will still look like a small, blurry image. If the picture is important, retaking it at higher resolution beats any amount of enlarging.",
      ],
    },
    {
      heading: "When the file is too small rather than too large",
      bullets: [
        "Raise the JPEG quality first — that adds real data rather than padding.",
        "Keep the largest pixel size the form allows; more pixels naturally means more kilobytes.",
        "Avoid a heavily smoothed or beauty-filtered photograph; it compresses to almost nothing and always lands under the floor.",
        "Check the result against both ends of the range before uploading.",
      ],
    },
  ],
  "signature-transparent": [
    {
      heading: "What 'cleaning' actually does",
      paragraphs: [
        "The tool looks at the brightness of every pixel. Anything lighter than the threshold you set is treated as paper and turned white or fully transparent; anything darker is treated as ink and pushed towards solid black or blue. That is the whole trick, and it is why the sensitivity control matters: too low leaves a grey cast from the paper, too high erases the thin start and finish of each stroke — which is exactly the part a verifier uses to judge whether two signatures came from the same hand.",
      ],
    },
    {
      heading: "Transparent PNG or white JPEG?",
      bullets: [
        "Transparent PNG — for placing the signature onto a document, a letter or a PDF, so whatever is underneath shows through.",
        "White-background JPEG — for an examination or passport upload, because forms that ask for a JPEG reject a PNG, and some portals render transparency as black.",
        "Both, if you are preparing a file library for the season. It costs one extra download.",
      ],
    },
    {
      heading: "Photographing the signature well",
      paragraphs: [
        "Sign large, around 8 to 10 cm wide, with a black or dark blue pen on unlined white A4. Lay the paper on a dark surface, hold the phone parallel to the page rather than at an angle, and let daylight come from the side so no shadow of your hand falls across the ink. Photograph the whole sheet and crop afterwards; filling the frame with the signature introduces perspective distortion that no cleaner can undo.",
      ],
    },
    {
      heading: "Meeting the required box size",
      paragraphs: [
        "Signature specifications are wide rather than tall and are usually given in millimetres: 40 × 20 mm for SSC, 50 × 20 mm for RRB, 80 × 35 mm for CAT, 35 × 15 mm for CTET. Trim the empty margin around the cleaned signature first, then resize to the pixel equivalent at the stated DPI, so the ink fills the box the way a verifier expects instead of sitting as a small mark in a corner.",
      ],
    },
  ],
  "thumb-impression": [
    {
      heading: "Where a thumb impression is required",
      paragraphs: [
        "Banking recruitment led the way and the rest followed: IBPS, SBI, RBI and the regional rural banks ask for a left thumb impression at 240 x 240 pixels and 20 to 50 KB, uploaded in the same step as the photograph, the signature and a handwritten declaration. Several railway, state police and defence portals now ask for one too, usually reusing the signature box at 140 x 60 pixels or printing a 35 x 15 mm space on the form. The impression is what the examination centre matches on the day of the test, so it has to be legible rather than merely present.",
      ],
    },
    {
      heading: "Taking an impression that will pass",
      bullets: [
        "Use a blue or black stamp pad rather than an ink bottle — poured ink floods the ridges and prints a solid blob.",
        "Press once, firmly, and roll the thumb slightly from side to side so the whole pad prints.",
        "Print on plain white unlined paper; lines and shading confuse every cleaning tool.",
        "Let it dry before you photograph it, or the ridges smear into each other.",
        "Take two or three impressions and use the clearest one instead of retouching a poor print.",
      ],
    },
    {
      heading: "Photographing or scanning it",
      paragraphs: [
        "A scan at 200 to 300 DPI is the best input, because it has no shadow and no perspective distortion. If you are using a phone, place the paper on a table in daylight, hold the camera directly above it rather than at an angle, and make sure your own shadow is not falling across the sheet. Fill the frame with the impression and a small margin of paper — a photograph of a whole A4 sheet leaves the impression only a few hundred pixels wide, and enlarging that afterwards produces the soft, grey result that portals reject.",
      ],
    },
    {
      heading: "Why cleaning matters more than resizing",
      paragraphs: [
        "The specification is a pixel size and a KB range, so it is tempting to resize and be done. But the reason a thumb impression is refused is almost never its dimensions: it is the grey cast of the paper, the shadow along one edge, or ridges so faint that the verifying officer cannot compare them. Whitening the paper to pure white while keeping the ink dark solves all three at once, and it also cuts the file size sharply, because a flat white background compresses to almost nothing. That is why a cleaned impression at 240 x 240 pixels usually lands around 20 to 30 KB with the ridge detail intact, while an untouched photograph of the same paper struggles to stay under 50 KB.",
      ],
    },
    {
      heading: "Sizes stated by the common forms",
      bullets: [
        "Banking exams — IBPS PO and Clerk, SBI PO and Clerk, RBI: 240 x 240 px, 20 to 50 KB, JPEG.",
        "Handwritten declaration on the same forms: 800 x 400 px, 50 to 100 KB.",
        "Railway and several state portals: the signature box, 140 x 60 px, 10 to 20 KB.",
        "Police and state recruitment forms printed with a 35 x 15 mm space: 276 x 118 px at 200 DPI.",
        "Where nothing is stated: a 300 x 300 pixel square under 50 KB is accepted everywhere we have seen.",
      ],
    },
    {
      heading: "Nothing leaves your device",
      paragraphs: [
        "A thumb impression is biometric data, and it is the one file in an application bundle that you cannot change if it is ever misused. This tool processes it entirely inside your browser: the image is decoded, cleaned and re-encoded on your own device, and no copy is uploaded, logged or retained. Switch your network off before you use it and everything still works, which is the simplest way to confirm that for yourself.",
      ],
    },
  ],
  "draw-signature": [
    {
      heading: "When drawing beats photographing",
      paragraphs: [
        "Drawing directly on a touchscreen produces a signature that is already clean, transparent and exactly the shape you need, with no paper tone, shadow or crop to deal with. It is the fastest route when you have no printer, no scanner and no clean paper — signing a delivery form, an office document or a scanned letter you must return by email.",
      ],
    },
    {
      heading: "When to use pen and paper instead",
      paragraphs: [
        "A finger-drawn signature rarely resembles the one on your identity documents, and that resemblance is what an examination centre, a bank or a police verification officer checks. For any application where the signature will be compared with an existing record — examinations, passports, bank accounts — sign on paper, photograph it and clean it instead. A stylus narrows the gap considerably if you have one.",
      ],
    },
    {
      heading: "Getting a natural-looking result",
      bullets: [
        "Draw large and slowly; small fast strokes on a touchscreen come out jagged.",
        "Use a thicker stroke for a pen-like look, thinner for a fine-nib look.",
        "Sign several times and keep the best attempt rather than editing one.",
        "Export as a transparent PNG for documents, or a white-background JPEG when a form insists on JPEG.",
        "Keep the file private. A clean transparent signature is the single most reusable piece of your identity.",
      ],
    },
  ],
  "sign-pdf": [
    {
      heading: "Placing a signature on a PDF without printing it",
      paragraphs: [
        "The usual routine — print, sign, scan, hope the file is small enough — costs a trip to a shop and produces a grey, oversized scan. Placing a signature image directly onto the page keeps the document crisp, keeps the file small, and lets you position the signature precisely on the line rather than wherever the scanner happened to land.",
      ],
    },
    {
      heading: "Doing it so it looks right",
      bullets: [
        "Use a cleaned, transparent signature so the page shows through instead of a white box.",
        "Size it to sit within the signature line, not across the printed text above it.",
        "Keep the scale natural. A signature stretched across half the page looks forged.",
        "Type a date into the date field rather than drawing it, so it stays legible.",
        "Place it on the correct page — check the page number before you export.",
      ],
    },
    {
      heading: "What this is and is not",
      paragraphs: [
        "This places a visible image of your signature onto the page, which is what almost every form, offer letter and consent document asks for. It is not a cryptographic digital signature of the kind issued on a DSC token, and it is not an Aadhaar eSign. Where a statute or a tender requires one of those, use the official service; where a human reads and files the page, an image signature is what is expected.",
      ],
    },
  ],
  "watermark-image": [
    {
      heading: "Why watermark a document at all",
      paragraphs: [
        "A copy of an identity document travels further than you expect: a landlord forwards it, an office keeps it in a shared folder, a coaching centre stores it on a shared computer. Writing the purpose and the date across the copy — 'for rent agreement only, 28 July 2026' — makes it useless for anything else and gives you a record of who received it. Several banks and government offices now require exactly this on a self-attested copy.",
      ],
    },
    {
      heading: "Placement that protects without obscuring",
      bullets: [
        "Cross the photograph and the number area diagonally; those are the parts worth stealing.",
        "Keep opacity around 30 to 50 per cent so the text underneath remains readable.",
        "Include the recipient and the date, not just the word 'copy'.",
        "Do not cover a seal, a signature or the document number if the verifier needs to read it.",
        "Save as a new file so the clean original is never overwritten.",
      ],
    },
    {
      heading: "Date stamps on photographs",
      paragraphs: [
        "Some bank and state examination forms require the candidate's name and the date printed below the photograph, and reject anything without it. Add it as a text strip under the picture rather than across the face, keep it in a plain dark font on a light band, and confirm the whole photograph still meets the pixel and KB limits afterwards, since adding pixels changes both.",
      ],
    },
  ],
  "blur-image-part": [
    {
      heading: "Masking is safer than sending everything",
      paragraphs: [
        "Forms frequently need one part of a document: the address side of an Aadhaar card, a marksheet without the roll number, a bank statement without the account number. Hiding the rest reduces what a leaked copy enables — but only if the masking is genuinely irreversible, which is where most people go wrong.",
      ],
    },
    {
      heading: "Use a solid block, not a light blur",
      paragraphs: [
        "A gentle blur over a known layout can often be reversed well enough to guess the digits, because a twelve-digit number in a fixed font has very few plausible readings. Use a solid opaque rectangle for numbers, or push the blur strength high enough that no edge of a digit survives. Then reopen the saved file and check: if you can still make out the shapes, so can somebody else.",
      ],
    },
    {
      heading: "What to mask on the documents people send most",
      bullets: [
        "Aadhaar: the full twelve-digit number and the QR code, leaving the last four digits if a form asks to match them.",
        "PAN: the number, unless the form is specifically collecting the PAN.",
        "Bank statement or passbook: account number, IFSC, balance and transaction lines.",
        "Marksheet: roll number and registration number when only the marks matter.",
        "Passport: the machine-readable strip at the bottom of the page.",
      ],
    },
  ],
  "join-photos": [
    {
      heading: "One image where a form allows one upload",
      paragraphs: [
        "Portals routinely provide a single upload box for a document that has two sides — an Aadhaar card, a driving licence, a voter ID — or ask for a photograph and a signature together in one file. Joining the images beforehand is faster and safer than filling the form twice, and it prevents the common failure where a candidate uploads the front of a card and forgets the back.",
      ],
    },
    {
      heading: "Getting a clean join",
      bullets: [
        "Photograph both sides at the same distance and in the same light, so the halves match.",
        "Crop each side to its own edges before joining; leftover desk in one half looks like a mistake.",
        "Stack vertically for portrait documents and side by side for landscape cards, so the result is not an awkward shape.",
        "Keep a small white gap between them so a verifier can see they are two separate faces of the card.",
        "Check the KB limit after joining, since two images together are naturally larger.",
      ],
    },
    {
      heading: "Photo plus signature in one file",
      paragraphs: [
        "SSC and several state boards ask for a combined image with the photograph above and the signature below, at a stated overall size. Prepare each part properly first — the photograph cropped and framed, the signature cleaned and trimmed — then join them in the order the notification specifies, and finally resize the combined image to the required pixels and KB.",
      ],
    },
  ],
  "circle-crop": [
    {
      heading: "Where a circular crop is actually needed",
      paragraphs: [
        "Profile pictures on WhatsApp, LinkedIn, Google and most messaging apps are displayed as circles, and a rectangular photograph gets its corners and often its chin cut off by the platform's own crop. Cropping to a circle yourself puts you in control of what survives. It is also useful for a round stamp, a logo mark or a badge photograph on an identity card.",
      ],
    },
    {
      heading: "Transparent or coloured background",
      bullets: [
        "Transparent PNG — for placing over a coloured page, a document or a website; the corners disappear entirely.",
        "White or brand-coloured background — for a platform that does not support transparency, or when you want a visible ring.",
        "Keep the face centred and slightly above the middle, which is where a circle crops most kindly.",
        "Export at least 400 × 400 pixels; profile images are displayed larger than people expect on desktop.",
      ],
    },
    {
      heading: "Not for application forms",
      paragraphs: [
        "No examination or passport portal accepts a circular photograph, and transparency is rejected outright by many. Keep the circular version for profiles and the rectangular, white-background version for applications — they are prepared from the same crop, so they will look consistent.",
      ],
    },
  ],
  "social-image-resize": [
    {
      heading: "Every platform has its own frame",
      paragraphs: [
        "Upload one image everywhere and each platform crops it differently: a landscape photograph loses its edges as a story, a portrait one loses its top and bottom as a thumbnail. Resizing to each target frame yourself is the difference between a post that looks composed and one that looks accidental, and it takes seconds once the crop is right.",
      ],
    },
    {
      heading: "The sizes worth remembering",
      bullets: [
        "1080 × 1080 — square feed post, the safest default.",
        "1080 × 1350 — portrait feed post, which occupies the most screen on a phone.",
        "1080 × 1920 — story and reel cover, 9:16.",
        "1280 × 720 — video thumbnail, 16:9.",
        "1200 × 630 — link preview image for a website or a shared article.",
        "400 × 400 — profile picture, displayed as a circle on most platforms.",
      ],
    },
    {
      heading: "Keeping text inside the safe area",
      paragraphs: [
        "Interfaces overlay their own controls on top of your image: a story has a caption bar at the bottom and a profile row at the top, a thumbnail gets a duration badge in the corner. Keep any text and the subject's face within the middle two-thirds of the frame and nothing important will be hidden, whichever platform reflows the layout next month.",
      ],
    },
  ],
  "rotate-image": [
    {
      heading: "Why a photograph appears sideways",
      paragraphs: [
        "Phone cameras store the picture the way the sensor read it and add a small note saying which way up it should be displayed. Software that reads the note shows it correctly; software that ignores it — and many government upload forms do — shows it rotated. That is why a photograph looks fine in your gallery and sideways in the portal preview. Rotating the pixels themselves, as this tool does, removes the ambiguity entirely.",
      ],
    },
    {
      heading: "Rotate, flip, or straighten",
      bullets: [
        "Rotate in 90-degree steps to fix an upright photograph shown on its side.",
        "Flip horizontally to correct a selfie that mirrored the writing behind you — but never flip a photograph of a document.",
        "Straighten by a few degrees when a scan or a signature sheet was photographed at an angle.",
        "Re-check the pixel dimensions afterwards: rotating a 200 × 230 image gives 230 × 200, which may no longer match the form.",
      ],
    },
    {
      heading: "Documents and signature sheets",
      paragraphs: [
        "A page photographed at a slight angle reads badly and often fails an automated check. Straighten it before cropping, keep the page edges parallel to the frame, and crop the surrounding desk away afterwards. For a multi-page scan, confirm every page has the same orientation before you build the PDF — a single upside-down page is a common reason a document upload is returned.",
      ],
    },
  ],
  "photo-size-checker": [
    {
      heading: "Find out why the portal said no",
      paragraphs: [
        "Upload messages are written to be short, not helpful: 'Invalid image' or 'Photo does not meet specifications' with no detail. This tool reads your file and reports everything a portal could be measuring — pixel width and height, aspect ratio, file size in KB, actual format, whether the extension matches the encoding, and the DPI written into the file — so you can compare each value against your notification instead of guessing.",
      ],
    },
    {
      heading: "The checks portals run, in the order they usually fail",
      bullets: [
        "Format: a PNG or HEIC renamed to .jpg is read as invalid, whatever the file name says.",
        "Pixel dimensions: outside the stated range, or the wrong aspect ratio by a pixel or two.",
        "File size: over the maximum, or under a minimum people forget exists.",
        "DPI: a handful of portals read the density field and refuse anything below the stated figure.",
        "Face detection: the head is too small in the frame, tilted, or lost against a patterned background.",
      ],
    },
    {
      heading: "Nothing leaves your device",
      paragraphs: [
        "The inspection happens in your browser, so you can check an identity document or a signature without uploading it anywhere. That also means it works offline, which is worth knowing when you are checking files on a slow connection at the last minute before a deadline.",
      ],
    },
  ],
  "pdf-to-jpg": [
    {
      heading: "When a form wants an image, not a PDF",
      paragraphs: [
        "Plenty of portals accept only JPEG for a certificate, and plenty of people only have the PDF the issuing body sent them. Converting each page to an image solves that, and it is also the way to extract one page from a multi-page document — a single marksheet page out of a five-page transcript, for instance — without any PDF editing.",
      ],
    },
    {
      heading: "Choosing the render resolution",
      bullets: [
        "150 DPI: readable on screen and in print, and small enough for most upload limits.",
        "200 to 300 DPI: use when the smallest print on the page matters, such as a seal or a handwritten remark.",
        "72 DPI: only for a rough preview; the small text will not survive.",
        "Check the KB limit after converting — a 300 DPI page image can easily exceed 1 MB.",
      ],
    },
    {
      heading: "Working locally on documents",
      paragraphs: [
        "Rendering runs in your browser, which is the point: marksheets, certificates and bank statements are exactly the documents you should not be uploading to an unknown server for a format conversion. There is no server side to this tool, so nothing is stored, logged or retained.",
      ],
    },
  ],
  "pdf-organise": [
    {
      heading: "Reorder, remove, rotate and split",
      paragraphs: [
        "Scanned documents arrive in the wrong order, upside down, or with a blank back for every page. Fixing that before you upload matters because portals count pages, reject blank ones and display whatever orientation you gave them to the verifier. Reordering to match the sequence the form lists — and dropping the pages it did not ask for — also brings the file size down without touching quality.",
      ],
    },
    {
      heading: "What to do before submitting a document set",
      bullets: [
        "Put the page showing your name and number first.",
        "Delete blank backs, scanner test pages and duplicates.",
        "Rotate every page to the same upright orientation.",
        "Split a combined scan into one document per certificate when the form has separate fields.",
        "Check the final page count against the form's limit.",
      ],
    },
    {
      heading: "Page structure is preserved",
      paragraphs: [
        "Pages are moved and copied as they are, so text stays selectable, quality is untouched and nothing is re-rendered. That makes this the safe first step: organise, then compress only if the result is still too large, rather than compressing a document you are about to reorder anyway.",
      ],
    },
  ],
  "pdf-page-size": [
    {
      heading: "Why page size matters on an upload",
      paragraphs: [
        "A document assembled from phone photographs often has pages of several different sizes, and a scan made in the US default arrives as Letter rather than A4. Verifiers print what you send, and a mixed-size or Letter document prints with cut edges or odd margins on Indian A4 paper. Normalising every page to one size makes the printed copy predictable, which is the whole point of the upload.",
      ],
    },
    {
      heading: "Choosing a size and fit",
      bullets: [
        "A4 (210 × 297 mm) for anything that will be printed in India.",
        "Letter (8.5 × 11 in) only when a US institution asks for it.",
        "Fit inside the page to guarantee nothing is cropped — the safe default for certificates.",
        "Fill the page only when a small margin of trimming is acceptable.",
        "Keep the orientation of the original: forcing a landscape marksheet into portrait shrinks the text.",
      ],
    },
    {
      heading: "Normalising a document built from photographs",
      paragraphs: [
        "A PDF assembled from phone pictures usually has one page per photograph, each at whatever size and proportion the camera produced. Setting a single page size fixes the printed result, but check two things afterwards: that no page has been cropped by a fill-the-page setting, and that a landscape certificate has not been rotated into portrait, which shrinks its text to the point of illegibility. Fitting inside the page with a small white margin is almost always the right choice for something a verifier will print.",
      ],
    },
    {
      heading: "Page size and file size are separate",
      paragraphs: [
        "Changing the page size does not meaningfully change how many kilobytes the file occupies, because the image data inside each page is unchanged. If the document is also too large for the upload limit, normalise the pages first and compress afterwards — in that order, so you are not compressing pages you are about to rebuild.",
      ],
    },
  ],
  "pdf-unlock": [
    {
      heading: "Removing a password you already know",
      paragraphs: [
        "Bank statements, salary slips, Aadhaar downloads and policy documents arrive protected with a password derived from your name, date of birth or account number. That is fine to open, but useless when a portal needs to read the file: most upload forms reject a protected PDF outright, and no verifier will be given your password. Supplying the password once here produces an unprotected copy you can upload.",
      ],
    },
    {
      heading: "What this tool will not do",
      paragraphs: [
        "It will not guess, crack or recover a password you do not have. If you do not know the password, the only correct route is to ask the issuer for another copy — your bank, insurer or the UIDAI portal will reissue the document. That limit is deliberate: a tool that broke passwords would be a tool for reading other people's documents.",
      ],
    },
    {
      heading: "Handle the unprotected copy carefully",
      bullets: [
        "Upload it, then delete it. The protection existed for a reason.",
        "Do not leave the unlocked copy in a downloads folder on a shared or café computer.",
        "Never send an unlocked bank statement over a group chat.",
        "The password never leaves your device — the file is opened in your browser, not on a server.",
      ],
    },
  ],
  "pdf-extract-text": [
    {
      heading: "Copy text out of a PDF that resists copying",
      paragraphs: [
        "Filling a long application form means retyping names, addresses, certificate numbers and course titles that already exist in a document. Extracting the text lets you paste them instead, which removes the transcription errors that cause a form to be returned. It is also the quickest way to search a long notification for the paragraph about photograph specifications.",
      ],
    },
    {
      heading: "What can and cannot be extracted",
      bullets: [
        "A PDF created from a document — a notification, an offer letter, a statement — contains real text and extracts cleanly.",
        "A scanned PDF is a photograph of a page and contains no text at all; nothing can be extracted from it without OCR, which this tool does not do.",
        "Tables lose their column structure, because a PDF stores positions rather than a grid.",
        "Ligatures, Indic scripts and unusual fonts sometimes extract with odd characters — check names before pasting them into a form.",
      ],
    },
    {
      heading: "Processed on your device",
      paragraphs: [
        "The document is parsed in your browser, so a salary slip or a bank statement is never sent anywhere to be read. Nothing is retained after you close the tab.",
      ],
    },
  ],
  "photo-signature-combine": [
    {
      heading: "One file with the photograph above the signature",
      paragraphs: [
        "SSC and several state boards ask for a single image containing the photograph and the signature, at a stated overall pixel size and KB range. Assembling it by hand in a phone gallery app usually produces the wrong proportion or a visible seam. Preparing each part properly and then combining them keeps both elements the right shape and lets you hit the combined size limit in one step.",
      ],
    },
    {
      heading: "Prepare the parts first",
      bullets: [
        "Crop the photograph to the required ratio with the head correctly framed.",
        "Clean the signature so the paper tone is gone and the ink is dark.",
        "Trim the empty margin around the signature so it fills its half of the frame.",
        "Follow the order the notification gives — photograph above, signature below, in almost every case.",
        "Resize the combined image last, to the overall pixels and KB the form states.",
      ],
    },
  ],
  "background-remover": [
    {
      heading: "A plain background is a requirement, not a preference",
      paragraphs: [
        "After size, background is the most common reason an application photograph is refused. Specifications ask for plain white or a light, even colour, and a patterned wall, a doorway, a curtain or a visible shadow all count as failures — automated face checks also lose the outline of the head against a busy background. Replacing the background gives you the even field the rules ask for.",
      ],
    },
    {
      heading: "Which colour to choose",
      bullets: [
        "White: the default, accepted by passports, visas and almost every examination.",
        "Light blue: required by a handful of state and PSU forms, and by some employer ID cards.",
        "Light grey: occasionally specified for professional registrations.",
        "Never a dark or saturated colour, and never a gradient, however smart it looks.",
      ],
    },
    {
      heading: "Getting a clean edge",
      paragraphs: [
        "Replacement works from the difference between you and what is behind you, so it succeeds or fails at the moment the photograph is taken. Stand well clear of the wall so no shadow falls on it, use even daylight, and wear a colour that contrasts with the new background — a white shirt against white loses the shoulder line entirely. Hair against a busy background is the hardest case; a plainer wall behind you at capture time beats any amount of editing afterwards.",
      ],
    },
  ],
  "batch-resize": [
    {
      heading: "The same settings across a whole folder",
      paragraphs: [
        "Cyber-café operators, coaching centres and anyone filling forms for a family end up resizing dozens of photographs to the same specification. Doing it one at a time is where mistakes creep in — one file at the wrong size, one still 4 MB. Applying one set of rules to every file and downloading the results as a single ZIP removes both the tedium and the inconsistency.",
      ],
    },
    {
      heading: "How to run a batch safely",
      bullets: [
        "Group files by target specification before you start; one batch per exam, not one batch for everything.",
        "Set the pixel size and the KB range once, then check two or three outputs before trusting the rest.",
        "Keep file names meaningful — the ZIP preserves them, which is how you tell whose photograph is whose.",
        "Remember that crop framing is per-photograph; a batch resize cannot fix a badly framed picture.",
      ],
    },
    {
      heading: "Local processing at any volume",
      paragraphs: [
        "Because every file is processed on your own device, a batch of a hundred photographs needs no upload bandwidth and exposes nobody's identity documents to a server. It also means the speed depends on your device rather than on somebody else's queue.",
      ],
    },
  ],
  "photo-sheet": [
    {
      heading: "Printable sheets that come out the right size",
      paragraphs: [
        "A photo shop charges for a sheet of passport photographs and rarely matches an exact specification. Building the sheet yourself gives you the precise physical size your application needs, in the quantity you need, from a photograph you have already cropped correctly. Take the file on a phone or a pen drive and any printer can produce it.",
      ],
    },
    {
      heading: "Capacity and paper",
      bullets: [
        "4 × 6 inch: six 35 × 45 mm photographs, two across and three down, with cutting gaps.",
        "A4: 36 photographs of the same size, useful for a family or a coaching batch.",
        "Eight per 4 × 6 print is possible only at the 35 × 35 mm studio square, not at 35 × 45 mm.",
        "Built at 300 DPI, so a 4 × 6 sheet is 1200 × 1800 pixels.",
        "Cut marks at every corner, so trimming stays straight.",
        "Matte paper if the photographs will be signed or stamped across; glossy otherwise.",
      ],
    },
    {
      heading: "The one print setting that matters",
      paragraphs: [
        "Print at 100 per cent or 'actual size' and switch off every 'fit to page' and 'shrink oversized pages' option. That single setting is responsible for nearly every sheet that comes back a few per cent too small — and a photograph measuring 33 × 43 mm instead of 35 × 45 mm is exactly what a counter clerk refuses.",
      ],
    },
  ],
  convert: [
    {
      heading: "Format, dimensions, DPI and KB in one pass",
      paragraphs: [
        "Application specifications rarely mention only one property. A typical line reads 'JPEG, 3.5 × 4.5 cm at 200 DPI, between 20 and 50 KB' — four requirements that most tools address separately, forcing you to convert in one place, resize in another and compress in a third, degrading the image at every step. Setting all four at once means the file is encoded exactly once.",
      ],
    },
    {
      heading: "Which format to choose",
      bullets: [
        "JPEG: photographs, and the only format most government portals accept.",
        "PNG: signatures with transparency, screenshots, and anything with flat colour or text.",
        "WEBP: smaller at the same quality, good for websites, still refused by many official forms.",
        "HEIC from an iPhone must be converted before uploading anywhere — portals do not read it.",
      ],
    },
    {
      heading: "About the DPI field",
      paragraphs: [
        "DPI is a note stored alongside the pixels saying how densely they should be printed. Setting it does not change the picture, and raising it on a small image adds no detail. It matters in two situations: when you are printing at a true physical size, and when a portal reads the density field and refuses anything below the figure it wants.",
      ],
    },
  ],
  scan: [
    {
      heading: "Turn a phone photograph into a document scan",
      paragraphs: [
        "A photograph of a certificate lying on a desk is not a scan: it is at an angle, the paper is grey, the desk is in the frame and the file is several megabytes. Detecting the page, straightening it, cropping to the edges and converting to a clean high-contrast image produces something a verifier accepts and a portal will take — usually at a tenth of the size.",
      ],
    },
    {
      heading: "Photographing a document well",
      bullets: [
        "Lay the page flat on a dark, plain surface so the edges are easy to find.",
        "Hold the phone parallel to the page, directly above the centre, not at an angle.",
        "Use even daylight and avoid your own shadow across the page.",
        "Fill most of the frame with the page, but keep all four corners inside it.",
        "Use the rear camera, and photograph each page separately rather than two at a time.",
      ],
    },
    {
      heading: "Black and white, greyscale or colour",
      paragraphs: [
        "Choose black and white for printed text — it is the smallest and the crispest. Choose greyscale when there is a handwritten remark or a faint stamp that a hard threshold would erase. Keep colour only when a seal, a photograph or a coloured signature is part of what is being verified, and accept the larger file that comes with it.",
      ],
    },
  ],
  "pdf-compress": [
    {
      heading: "Two kinds of large PDF",
      paragraphs: [
        "A scanned PDF contains a photograph of every page and its size is almost entirely image data; a PDF exported from a document contains text and drawing instructions and is usually small unless somebody pasted photographs into it. They need opposite treatments, so start by identifying which you have: a ten-page file at 12 MB is scanned, one at 300 KB is text.",
      ],
    },
    {
      heading: "Reducing a scan sensibly",
      bullets: [
        "Rasterise at 150 to 200 DPI — legible in print and on screen, without the size of 600 DPI.",
        "Use greyscale for text-only pages; colour triples the data for no benefit.",
        "Remove blank backs and pages the form did not ask for before compressing.",
        "Crop the black scanner border; it is pure file size with no information.",
        "Reduce quality in steps and check legibility, rather than jumping to the smallest setting.",
      ],
    },
    {
      heading: "The floor you should not go below",
      paragraphs: [
        "A document that cannot be read is rejected as surely as one that is too large. Before submitting, open the compressed file at full size and read the smallest text, the seal and any handwritten remark. If reaching the limit costs any of those, split the upload or reduce the page count instead of crushing the quality further.",
      ],
    },
  ],
  "image-to-pdf": [
    {
      heading: "When several photographs must become one document",
      paragraphs: [
        "Forms often provide a single PDF field for something you photographed in parts: both sides of a card, three pages of a certificate, a set of experience letters. Combining the images into one PDF in the right order, at a consistent page size, is what the portal expects — and it lets you name and store the result as a document rather than a folder of loose pictures.",
      ],
    },
    {
      heading: "Getting a tidy result",
      paragraphs: [
        "Two habits make the difference between a document a verifier accepts immediately and one that is queried. First, photograph or scan every page the same way, so the pages look like one document rather than a collection. Second, name the result the way the portal asks — 10th_marksheet.pdf rather than IMG_20260728 (3).pdf — because a clerk matching dozens of uploads to dozens of fields will not open a file to find out what it is.",
      ],
      bullets: [
        "Crop and straighten each image before adding it; the PDF preserves whatever you give it.",
        "Keep the order the form lists, with the identifying page first.",
        "Use one page size, usually A4, so the printed copy is predictable.",
        "Fit inside the page rather than filling it, so nothing is trimmed at the edges.",
        "Compress afterwards if the total exceeds the upload limit.",
      ],
    },
  ],
  "pdf-merge": [
    {
      heading: "Combine only what should be combined",
      paragraphs: [
        "Merging is right when a form provides one field for a set of documents, or when you are assembling a personal archive. It is wrong when the form has a separate field per certificate, because a merged bundle in a single field is a common reason an application is returned. Read the field labels first, then merge to match them.",
      ],
    },
    {
      heading: "Before and after merging",
      bullets: [
        "Put the page identifying you first, then follow the order the form lists.",
        "Remove blank backs and duplicates before merging rather than after.",
        "Check the orientation of every page in the combined file.",
        "Check both the page count and the total size against the portal's limits.",
        "Keep the individual originals; the verification stage often asks for one document on its own.",
      ],
    },
    {
      heading: "A sensible naming and folder habit",
      paragraphs: [
        "Merged bundles are easy to lose track of. Name each one for the field it was made for — experience_letters_combined.pdf, education_certificates.pdf — and keep it beside the individual files it came from rather than replacing them. When the verification stage asks for a single certificate months later, you will have it without rebuilding anything, and you will still know exactly which version was uploaded.",
      ],
    },
    {
      heading: "Quality is untouched",
      paragraphs: [
        "Merging copies pages as they are, so text stays selectable and images are not re-encoded. Compress only afterwards, and only if the combined file exceeds the limit — compressing each part first and then merging degrades quality for no reason.",
      ],
    },
  ],
};
