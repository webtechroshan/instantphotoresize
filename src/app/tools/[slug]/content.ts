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
      "Download the single photo, and optionally build a printable sheet — the Copies list shows how many the paper holds, six 35 × 45 mm photos on a 4 × 6 print and thirty-six on A4.",
    ],
    faqs: [
      {
        q: "What is the correct passport size photo dimension?",
        a: "In India the standard is 35 × 45 mm. The Passport Seva portal itself wants a digital file of exactly 630 × 810 pixels under 250 KB. A US passport or visa photo is 2 × 2 inches, Canada is 50 × 70 mm and most of Europe uses 35 × 45 mm. Pick the matching entry in the size list and the pixels are calculated for you.",
      },
      {
        q: "How many passport photos fit on a 4x6 print?",
        a: "Six — two across and three down. A 4 × 6 print is 101.6 × 152.4 mm, so a third 35 mm column would need 105 mm of width. Eight per print only works at the 35 × 35 mm studio square. An A4 sheet holds 36. The Copies list shows the capacity of the paper and size you picked, so nothing is silently dropped.",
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
  "signature-transparent": {
    steps: [
      "Sign on plain white paper with a black or dark blue pen and photograph it in daylight, holding the camera straight above.",
      "Upload the photo.",
      "Adjust the paper sensitivity until the paper disappears but no part of the stroke is lost.",
      "Choose a transparent PNG, or a white JPG under a KB limit if the form wants JPG.",
      "Download and check the signature against a white and a coloured background.",
    ],
    faqs: [
      {
        q: "How do I get a transparent signature without Photoshop?",
        a: "Photograph the signature on white paper and let the tool drop every pixel lighter than the threshold. That is exactly what a background-removal step does for high-contrast line art, and it needs no AI model.",
      },
      {
        q: "Why does my signature look patchy?",
        a: "Uneven light, a shadow across the paper, or a pen that is too light. Move to a window, keep the camera parallel to the paper, and if the strokes are still thin turn on 'thicken faint strokes'.",
      },
      {
        q: "Should I upload PNG or JPG to a government form?",
        a: "Nearly all Indian portals want JPG and reject PNG. Use the white JPG option with the KB limit from your notification. Keep the transparent PNG for signing PDFs and documents.",
      },
    ],
  },
  "thumb-impression": {
    steps: [
      "Press your left thumb on a stamp pad and print it firmly on plain white paper, once.",
      "Photograph or scan the paper flat, in even light, with no shadow across it.",
      "Upload it and pick your form size — 240 x 240 pixels for banking exams, or a custom box.",
      "Adjust the paper sensitivity until the ridges are dark and the paper is white.",
      "Download the JPG and check it opens at the size and file weight your portal states.",
    ],
    faqs: [
      {
        q: "What is the thumb impression size for IBPS and SBI exams?",
        a: "240 x 240 pixels, 20 to 50 KB, JPEG, on a white background, using the left thumb. It is submitted alongside a 200 x 230 pixel photograph and a 140 x 60 pixel signature.",
      },
      {
        q: "Left thumb or right thumb?",
        a: "Left, unless your notification says otherwise. Banking recruitment forms specify the left thumb, and a right-thumb impression is a documented reason for rejection at the verification stage.",
      },
      {
        q: "The ridges disappear when I clean it.",
        a: "Lower the paper sensitivity. The slider decides how dark a pixel has to be to count as ink, so a lower value keeps faint ridge detail at the cost of leaving some paper tone.",
      },
      {
        q: "Can I scan the impression instead of photographing it?",
        a: "Yes, and a scan is better. Scan at 200 to 300 DPI in colour or greyscale, then clean it here — a scan has no shadow and no perspective distortion.",
      },
      {
        q: "Is my thumb impression uploaded anywhere?",
        a: "No. The image is processed by your own browser on your own device and never sent to a server, which matters more for biometric data than for anything else you prepare for a form.",
      },
    ],
  },
  "draw-signature": {
    steps: [
      "Sign inside the box with your finger on a phone, a stylus on a tablet, or by holding the mouse button.",
      "Adjust the pen thickness and colour, and use undo if one stroke goes wrong.",
      "Choose a transparent PNG or a white JPG with a KB limit.",
      "Download it — and keep the file, so you never have to sign again.",
    ],
    faqs: [
      {
        q: "Is a drawn signature legally valid?",
        a: "In India an electronic signature is recognised under the Information Technology Act for most ordinary documents, but specific instruments — certain deeds, wills and powers of attorney — require a wet signature or a certified digital signature. For a government exam application, what matters is that the image matches the signature you use elsewhere.",
      },
      {
        q: "It looks nothing like my real signature.",
        a: "Drawing with a finger rarely does. Sign on paper and photograph it with the signature cleaner instead — that keeps your genuine handwriting, which is what the verifying officer compares against.",
      },
      {
        q: "What size is the downloaded image?",
        a: "900 × 300 pixels, a 3:1 shape close to what most application forms specify. Resize it exactly with the pixel resizer if your notification states different numbers.",
      },
    ],
  },
  "sign-pdf": {
    steps: [
      "Upload the PDF you need to sign.",
      "Add your signature — a photo on white paper works, or use the draw-signature tool first.",
      "Leave 'make the paper transparent' ticked so the signature sits on the page rather than in a white box.",
      "Choose the page, click where the signature belongs, and set its width.",
      "Download the signed PDF.",
    ],
    faqs: [
      {
        q: "Is the document uploaded anywhere?",
        a: "No. The PDF is opened, stamped and saved inside your browser. That is the whole point — signing agreements and bank forms on a stranger's server is a genuine risk.",
      },
      {
        q: "Does this create a digital signature certificate?",
        a: "No. It places a picture of your signature on the page, which is what most employers, landlords and offices ask for. A cryptographic DSC needs a licensed certifying authority and a USB token.",
      },
      {
        q: "Will the text stay selectable?",
        a: "Yes. Only the image is added — nothing is rasterised, so the file size barely changes and the text remains searchable.",
      },
    ],
  },
  "watermark-image": {
    steps: [
      "Upload the photo or scanned document.",
      "Type the watermark text, and tick the date if the form needs a date stamp.",
      "Choose a corner, the centre, or tiled across the whole image.",
      "Set size, opacity, rotation and colour so the text is readable but not overpowering.",
      "Download, optionally under a KB limit.",
    ],
    faqs: [
      {
        q: "How should I watermark an Aadhaar or PAN copy?",
        a: "Tile the watermark across the whole image at around 40% opacity and write who it is for and the date — for example 'Only for SBI KYC, 12/07/2026'. That makes reuse of the copy obvious and traceable.",
      },
      {
        q: "Some forms want the date printed on the photo. Is that this?",
        a: "Yes. Tick the date option and put it in a bottom corner at a small size. Bank and some state exams ask for a photograph with the date visible on it.",
      },
      {
        q: "Can I remove a watermark with this?",
        a: "No, and it is not something we will build. Removing someone else's watermark is a copyright problem, not a technical one.",
      },
    ],
  },
  "blur-image-part": {
    steps: [
      "Upload the document photo or screenshot.",
      "Drag the box over the first thing you want hidden and resize it from a corner.",
      "Press 'add another area' and repeat for each additional item.",
      "Choose blur, pixelate or a solid block, and set the strength.",
      "Preview, then download.",
    ],
    faqs: [
      {
        q: "Is a blur really safe for an Aadhaar number?",
        a: "Not always. A heavy blur is hard to reverse, but a short digit string in a lightly blurred or pixelated box can sometimes be reconstructed. For anything that matters, use the solid block.",
      },
      {
        q: "Can I hide more than one thing?",
        a: "Yes — lock in as many areas as you like with 'add another area', then apply them all at once.",
      },
      {
        q: "Does the hidden data stay inside the file?",
        a: "No. The pixels themselves are replaced before the image is re-encoded, so there is no hidden layer to peel back — unlike a black rectangle drawn on top in a PDF editor.",
      },
    ],
  },
  "join-photos": {
    steps: [
      "Add all the images, then use up and down to put them in the right order.",
      "Choose stacked, side by side, or a grid with a number of columns.",
      "Set the gap and its colour.",
      "Optionally set a maximum KB, then join and download.",
    ],
    faqs: [
      {
        q: "How do I put the front and back of an ID in one file?",
        a: "Add both photos, keep 'stacked vertically' and set a small white gap. The result is a single portrait image that fits any upload box asking for one file.",
      },
      {
        q: "Will the images be distorted?",
        a: "No. They are scaled to a common edge and centred, so proportions are preserved even when the two photos are different sizes.",
      },
      {
        q: "Can I make a PDF instead?",
        a: "Yes — use the image to PDF tool, which puts each image on its own page.",
      },
    ],
  },
  "circle-crop": {
    steps: [
      "Upload a photo.",
      "Drag the square frame over your face — a profile picture works best with the head slightly above centre.",
      "Choose a circle or a rounded square, and the output pixel size.",
      "Add a border if you want one, then download the PNG.",
    ],
    faqs: [
      {
        q: "Why is the download a PNG?",
        a: "Because the area outside the circle is transparent, and JPG cannot store transparency — it would fill the corners with white or black.",
      },
      {
        q: "What size should a profile photo be?",
        a: "512 × 512 pixels is a safe default that looks sharp on every platform. WhatsApp displays around 500 × 500, LinkedIn 400 × 400 and Google 250 × 250, and all of them downscale cleanly from 512.",
      },
      {
        q: "Will WhatsApp crop it again?",
        a: "It displays inside a circle, and since your image is already circular nothing extra is lost. Cropping it yourself is how you stop the app cutting off the top of your head.",
      },
    ],
  },
  "social-image-resize": {
    steps: [
      "Upload the image you want to publish.",
      "Tap every platform size you need — Instagram, YouTube, WhatsApp, LinkedIn, X, Facebook, Pinterest.",
      "Choose whether to fill the frame, which crops the edges, or fit inside it, which adds bars.",
      "Generate, then download individually or as a ZIP.",
    ],
    faqs: [
      {
        q: "What is the correct YouTube thumbnail size?",
        a: "1280 × 720 pixels, a 16:9 frame, under 2 MB. Anything smaller is upscaled by YouTube and looks soft on a television.",
      },
      {
        q: "Fill or fit — which should I choose?",
        a: "Fill for photos, because bars look amateurish. Fit when the image contains text or a logo you cannot afford to crop.",
      },
      {
        q: "Are these sizes current?",
        a: "They are the sizes each platform currently recommends, and they change occasionally. If a platform rejects a size, the pixel resizer will produce whatever exact numbers it asks for.",
      },
    ],
  },
  "rotate-image": {
    steps: [
      "Upload the image.",
      "Rotate left or right in 90° steps until it is upright.",
      "Flip horizontally if the photo was taken with a selfie camera and the text reads backwards.",
      "Use the straighten slider for a small tilt.",
      "Apply, then download.",
    ],
    faqs: [
      {
        q: "Why does my photo look sideways only on some devices?",
        a: "The picture is stored one way with an EXIF orientation flag telling software to turn it. Portals often ignore that flag. Rotating here bakes the correct orientation into the pixels, so it looks right everywhere.",
      },
      {
        q: "Why does straightening zoom in?",
        a: "Turning a rectangle inside a rectangle exposes empty triangles at the corners. Scaling up slightly hides them, which is what every photo editor does.",
      },
      {
        q: "Does rotating reduce quality?",
        a: "A 90° turn is lossless in terms of pixels; the re-encode costs a little. A tilt resamples the image, so do it once rather than repeatedly.",
      },
    ],
  },
  "photo-size-checker": {
    steps: [
      "Upload the file you are about to submit.",
      "Read its real dimensions, file size, format and stored DPI.",
      "Choose your exam and whether it is the photo, signature or thumb impression.",
      "Fix whatever is marked, using the linked resizer.",
    ],
    faqs: [
      {
        q: "How do I check the DPI of a photo?",
        a: "The DPI is written inside the JPEG header, and this tool reads it. PNG and WEBP usually store nothing, which is why a form asking for 200 DPI generally means 'produce the right pixel count', not 'set a tag'.",
      },
      {
        q: "The portal rejected my file but everything here passes.",
        a: "Then the problem is not the size. The usual remaining causes are the file name containing spaces or special characters, a coloured or patterned background, spectacles or a cap, a face that is too small in the frame, or a signature in block capitals rather than running handwriting.",
      },
      {
        q: "Where do the exam rules come from?",
        a: "The official upload instructions published with each notification. Each exam page shows whether we have re-checked it recently, and which document it came from — always confirm against your own notification, because boards do change limits.",
      },
    ],
  },
  "pdf-to-jpg": {
    steps: [
      "Upload the PDF.",
      "Choose the DPI: 150 for on-screen use, 200 for uploads, 300 for printing.",
      "Choose JPG for small files or PNG for lossless output.",
      "Convert, then download each page or the ZIP.",
    ],
    faqs: [
      {
        q: "Which DPI should I choose?",
        a: "200 DPI is the practical answer for anything you are going to upload — legible, and small enough to fit a KB limit. Use 300 only if the page will be printed.",
      },
      {
        q: "Can I convert only one page?",
        a: "Every page is rendered, then you download only the one you want. If you would rather cut the PDF down first, use the page organiser.",
      },
      {
        q: "Is there a page limit?",
        a: "No, but a very long document takes time and memory because each page is rendered locally. A hundred-page PDF on an old phone will be slow.",
      },
    ],
  },
  "pdf-organise": {
    steps: [
      "Upload the PDF and wait for the page thumbnails.",
      "Use the arrows to move a page, 'rotate' to turn it, and 'delete' to drop it.",
      "Check the position labels — they show the new order and the original page number.",
      "Save the PDF.",
    ],
    faqs: [
      {
        q: "Does this reduce quality?",
        a: "No. Pages are copied across as they are, not re-rendered, so text remains selectable and the file size is essentially unchanged.",
      },
      {
        q: "Can I split a PDF into two files?",
        a: "Delete the pages you do not want and save, then reload the original and do the opposite. For a straight page-range extract, the PDF merge and split tool is quicker.",
      },
      {
        q: "Why is one page sideways in the thumbnail?",
        a: "It was scanned that way, and the rotation is stored in the page. Press rotate until it looks right and the saved file will match.",
      },
    ],
  },
  "pdf-page-size": {
    steps: [
      "Upload the PDF.",
      "Choose A4, A5, A3, Letter or Legal, and portrait or landscape.",
      "Set the margin in points — 24 points is about 8 mm.",
      "Convert; the file downloads automatically.",
    ],
    faqs: [
      {
        q: "Why do my pages print at different sizes?",
        a: "Because the PDF contains pages of different physical dimensions, which happens whenever scans and phone photos are combined. Forcing everything to A4 makes the document print consistently.",
      },
      {
        q: "Will anything be cut off?",
        a: "No. Each page is scaled down to fit inside the margins and centred, so content is never trimmed — it may just appear slightly smaller.",
      },
      {
        q: "Does it stay searchable?",
        a: "Yes. Pages are embedded rather than rasterised, so the text layer survives.",
      },
    ],
  },
  "pdf-unlock": {
    steps: [
      "Upload the password-protected PDF.",
      "Type the password you already use to open it.",
      "Press remove password; the unlocked copy downloads automatically.",
    ],
    faqs: [
      {
        q: "Can this open a PDF whose password I do not know?",
        a: "No. It needs the correct password, and it makes no attempt to guess or break one. Tools that claim otherwise are either lying or uploading your document.",
      },
      {
        q: "Is my bank statement safe here?",
        a: "The file and the password stay in your browser; neither is transmitted. That is precisely why we built this rather than linking to an online service.",
      },
      {
        q: "Why is the unlocked file bigger, and why can I no longer select the text?",
        a: "Removing encryption requires re-saving the document, and the library that can decrypt it only gives us rendered pages. So the output is an image-based PDF: it opens and prints anywhere, but the text layer is gone. Use the original when you need to copy text.",
      },
    ],
  },
  "pdf-extract-text": {
    steps: [
      "Upload the PDF.",
      "Press extract text.",
      "Read it page by page, copy everything, or download a .txt file.",
    ],
    faqs: [
      {
        q: "Nothing came out — why?",
        a: "The PDF is a scan: a picture of a page with no text layer. Extracting words from an image needs optical character recognition, which this tool deliberately does not attempt rather than give you unreliable output on Indian documents.",
      },
      {
        q: "Can I get a Word file?",
        a: "Not here. Faithful PDF-to-Word conversion needs layout reconstruction that cannot be done well in a browser, and a bad conversion wastes more time than retyping. The plain text is accurate and you can paste it into Word yourself.",
      },
      {
        q: "Is the layout preserved?",
        a: "No — you get the reading-order text with the whitespace normalised. Columns and tables will run together.",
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
