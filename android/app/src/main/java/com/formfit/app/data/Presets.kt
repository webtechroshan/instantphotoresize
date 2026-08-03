package com.formfit.app.data

// GENERATED FILE — edit src/data/presets.ts and run scripts/generate-android-presets.mjs instead.

enum class DocType(val label: String) {
    PHOTO("Photo"),
    SIGNATURE("Signature"),
    THUMB("Thumb Impression"),
}

data class DocSpec(
    val docType: DocType,
    val widthPx: Int,
    val heightPx: Int,
    val minKb: Int,
    val maxKb: Int,
    val bgColor: String,
    val notes: String?,
) {
    val aspect: Float get() = widthPx.toFloat() / heightPx.toFloat()
    val label: String
        get() = "${widthPx}×${heightPx} px, " +
            (if (minKb > 0) "$minKb–$maxKb KB" else "max $maxKb KB") + ", JPG"
}

data class Exam(
    val slug: String,
    val name: String,
    val shortName: String,
    val authority: String,
    val category: String,
    val specs: List<DocSpec>,
)

val EXAMS: List<Exam> = listOf(
    Exam(
        slug = "ssc-cgl",
        name = "SSC CGL (Combined Graduate Level)",
        shortName = "SSC CGL",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm. Recent colour photo, light background, no cap or spectacles."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm. Black or blue ink on white paper, filling at least 75% of the frame."),
        ),
    ),
    Exam(
        slug = "ssc-chsl",
        name = "SSC CHSL (Combined Higher Secondary Level)",
        shortName = "SSC CHSL",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm."),
        ),
    ),
    Exam(
        slug = "ssc-gd-constable",
        name = "SSC GD Constable",
        shortName = "SSC GD",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm."),
        ),
    ),
    Exam(
        slug = "ssc-mts",
        name = "SSC MTS (Multi Tasking Staff)",
        shortName = "SSC MTS",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm."),
        ),
    ),
    Exam(
        slug = "ssc-je",
        name = "SSC JE (Junior Engineer)",
        shortName = "SSC JE",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm."),
        ),
    ),
    Exam(
        slug = "ssc-stenographer",
        name = "SSC Stenographer",
        shortName = "SSC Steno",
        authority = "Staff Selection Commission",
        category = "ssc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "SSC specifies about 3.5 cm x 4.5 cm."),
            DocSpec(DocType.SIGNATURE, 315, 157, 10, 20, "#ffffff", "SSC specifies about 4.0 cm x 2.0 cm."),
        ),
    ),
    Exam(
        slug = "rrb-ntpc",
        name = "RRB NTPC (Non-Technical Popular Categories)",
        shortName = "RRB NTPC",
        authority = "Railway Recruitment Board",
        category = "railway",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 20, 50, "#ffffff", "Colour photo not older than 3 months, 35mm x 45mm."),
            DocSpec(DocType.SIGNATURE, 591, 236, 10, 40, "#ffffff", "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters."),
        ),
    ),
    Exam(
        slug = "rrb-group-d",
        name = "RRB Group D (Level 1)",
        shortName = "RRB Group D",
        authority = "Railway Recruitment Board",
        category = "railway",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 20, 50, "#ffffff", "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months."),
            DocSpec(DocType.SIGNATURE, 591, 236, 10, 40, "#ffffff", "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters."),
        ),
    ),
    Exam(
        slug = "rrb-alp",
        name = "RRB ALP (Assistant Loco Pilot)",
        shortName = "RRB ALP",
        authority = "Railway Recruitment Board",
        category = "railway",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 20, 50, "#ffffff", "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months."),
            DocSpec(DocType.SIGNATURE, 591, 236, 10, 40, "#ffffff", "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters."),
        ),
    ),
    Exam(
        slug = "rrb-je",
        name = "RRB JE (Junior Engineer)",
        shortName = "RRB JE",
        authority = "Railway Recruitment Board",
        category = "railway",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 20, 50, "#ffffff", "RRB specifies 35 mm x 45 mm, white or light background, taken within 3 months."),
            DocSpec(DocType.SIGNATURE, 591, 236, 10, 40, "#ffffff", "RRB specifies about 50 mm x 20 mm, running handwriting, not block letters."),
        ),
    ),
    Exam(
        slug = "ibps-po",
        name = "IBPS PO (Probationary Officer)",
        shortName = "IBPS PO",
        authority = "Institute of Banking Personnel Selection",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
            DocSpec(DocType.THUMB, 240, 240, 20, 50, "#ffffff", "Left thumb impression in black or blue ink on white paper."),
        ),
    ),
    Exam(
        slug = "ibps-clerk",
        name = "IBPS Clerk",
        shortName = "IBPS Clerk",
        authority = "Institute of Banking Personnel Selection",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
            DocSpec(DocType.THUMB, 240, 240, 20, 50, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "ibps-rrb",
        name = "IBPS RRB (Regional Rural Banks)",
        shortName = "IBPS RRB",
        authority = "Institute of Banking Personnel Selection",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
            DocSpec(DocType.THUMB, 240, 240, 20, 50, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "sbi-po",
        name = "SBI PO (Probationary Officer)",
        shortName = "SBI PO",
        authority = "State Bank of India",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
            DocSpec(DocType.THUMB, 240, 240, 20, 50, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "sbi-clerk",
        name = "SBI Clerk (Junior Associate)",
        shortName = "SBI Clerk",
        authority = "State Bank of India",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
            DocSpec(DocType.THUMB, 240, 240, 20, 50, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "rbi-grade-b",
        name = "RBI Grade B Officer",
        shortName = "RBI Grade B",
        authority = "Reserve Bank of India",
        category = "banking",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "upsc-civil-services",
        name = "UPSC Civil Services (IAS/IPS)",
        shortName = "UPSC CSE",
        authority = "Union Public Service Commission",
        category = "upsc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 350, 350, 20, 200, "#ffffff", "Face must cover about 75% of the frame, plain white background, saved as photo.jpg."),
            DocSpec(DocType.SIGNATURE, 350, 350, 20, 200, "#ffffff", "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg."),
        ),
    ),
    Exam(
        slug = "upsc-nda",
        name = "UPSC NDA & NA",
        shortName = "NDA",
        authority = "Union Public Service Commission",
        category = "upsc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 350, 350, 20, 200, "#ffffff", "Face must cover about 75% of the frame, plain white background, saved as photo.jpg."),
            DocSpec(DocType.SIGNATURE, 350, 350, 20, 200, "#ffffff", "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg."),
        ),
    ),
    Exam(
        slug = "upsc-cds",
        name = "UPSC CDS (Combined Defence Services)",
        shortName = "CDS",
        authority = "Union Public Service Commission",
        category = "upsc",
        specs = listOf(
            DocSpec(DocType.PHOTO, 350, 350, 20, 200, "#ffffff", "Face must cover about 75% of the frame, plain white background, saved as photo.jpg."),
            DocSpec(DocType.SIGNATURE, 350, 350, 20, 200, "#ffffff", "UPSC now asks for three signatures arranged vertically on white paper, saved as signature.jpg."),
        ),
    ),
    Exam(
        slug = "neet-ug",
        name = "NEET UG",
        shortName = "NEET",
        authority = "National Testing Agency",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 236, 354, 10, 200, "#ffffff", "Postcard photo 4x6 inch also required separately."),
            DocSpec(DocType.SIGNATURE, 236, 118, 4, 30, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "jee-main",
        name = "JEE Main",
        shortName = "JEE Main",
        authority = "National Testing Agency",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 236, 354, 10, 200, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 236, 118, 4, 30, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "cuet-ug",
        name = "CUET UG",
        shortName = "CUET",
        authority = "National Testing Agency",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 236, 354, 10, 200, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 236, 118, 4, 30, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "ctet",
        name = "CTET (Central Teacher Eligibility Test)",
        shortName = "CTET",
        authority = "CBSE",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 10, 100, "#ffffff", "CTET specifies 3.5 cm (width) x 4.5 cm (height)."),
            DocSpec(DocType.SIGNATURE, 276, 118, 3, 30, "#ffffff", "CTET specifies 3.5 cm x 1.5 cm, running handwriting, not block letters."),
        ),
    ),
    Exam(
        slug = "ugc-net",
        name = "UGC NET",
        shortName = "UGC NET",
        authority = "National Testing Agency",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 236, 354, 10, 200, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 236, 118, 4, 30, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "gate",
        name = "GATE",
        shortName = "GATE",
        authority = "IIT / IISc",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 400, 520, 5, 600, "#ffffff", "3.5 cm x 4.5 cm, white background, face covering 60-70% of the frame. Allowed range 200x260 to 530x690 px."),
            DocSpec(DocType.SIGNATURE, 400, 128, 3, 300, "#ffffff", "Width must be 2.75 to 3.75 times the height; black or dark blue ink only. Allowed range 250x80 to 580x180 px."),
        ),
    ),
    Exam(
        slug = "cat",
        name = "CAT (Common Admission Test)",
        shortName = "CAT",
        authority = "IIMs",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 1200, 1200, 10, 80, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 800, 350, 10, 80, "#ffffff", "CAT specifies 80 mm x 35 mm, black pen on white paper."),
        ),
    ),
    Exam(
        slug = "clat",
        name = "CLAT",
        shortName = "CLAT",
        authority = "Consortium of NLUs",
        category = "education",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 500, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 100, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "nda-army-agniveer",
        name = "Indian Army Agniveer",
        shortName = "Agniveer",
        authority = "Indian Army",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 10, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 413, 236, 5, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "upp-constable",
        name = "UP Police Constable",
        shortName = "UP Police",
        authority = "UPPRPB",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 276, 354, 20, 50, "#ffffff", "UPPRPB specifies 35 mm x 45 mm, JPEG, 20 KB to 50 KB."),
            DocSpec(DocType.SIGNATURE, 276, 118, 5, 20, "#ffffff", "UPPRPB specifies 35 mm x 15 mm, JPEG, 5 KB to 20 KB."),
        ),
    ),
    Exam(
        slug = "bpsc",
        name = "BPSC (Bihar Public Service Commission)",
        shortName = "BPSC",
        authority = "BPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", "BPSC now captures the photo live through your webcam during registration, so only the signature is uploaded as a file. Use this preset for printing."),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "mpsc",
        name = "MPSC (Maharashtra Public Service Commission)",
        shortName = "MPSC",
        authority = "MPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "mppsc",
        name = "MPPSC (Madhya Pradesh PSC)",
        shortName = "MPPSC",
        authority = "MPPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "rpsc",
        name = "RPSC (Rajasthan Public Service Commission)",
        shortName = "RPSC",
        authority = "RPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", "Rajasthan OTR captures a live photo and also asks for a handwritten specimen plus Hindi and English signatures. Use this preset for printing."),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "wbpsc",
        name = "WBPSC (West Bengal PSC)",
        shortName = "WBPSC",
        authority = "WBPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "tnpsc",
        name = "TNPSC (Tamil Nadu PSC)",
        shortName = "TNPSC",
        authority = "TNPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "kpsc",
        name = "KPSC (Karnataka PSC)",
        shortName = "KPSC",
        authority = "KPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "gpsc",
        name = "GPSC (Gujarat PSC)",
        shortName = "GPSC",
        authority = "GPSC",
        category = "state",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 20, 50, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 10, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "indian-passport",
        name = "Indian Passport Application",
        shortName = "Passport",
        authority = "Ministry of External Affairs",
        category = "identity",
        specs = listOf(
            DocSpec(DocType.PHOTO, 630, 810, 10, 250, "#ffffff", "Passport Seva accepts exactly 630 x 810 px under 250 KB, white background, face covering about 80% of the frame, no spectacles."),
            DocSpec(DocType.SIGNATURE, 630, 250, 5, 100, "#ffffff", "Black or blue bold pen on white paper, cropped tight to a rectangle, under 100 KB. Photo and signature can be uploaded 12 times at most."),
        ),
    ),
    Exam(
        slug = "pan-card",
        name = "PAN Card Application",
        shortName = "PAN Card",
        authority = "Income Tax Department",
        category = "identity",
        specs = listOf(
            DocSpec(DocType.PHOTO, 197, 276, 5, 20, "#ffffff", "2.5 cm x 3.5 cm colour photo scanned at 200 DPI, maximum 20 KB."),
            DocSpec(DocType.SIGNATURE, 354, 157, 3, 10, "#ffffff", "4.5 cm x 2 cm at 200 DPI, maximum 10 KB."),
        ),
    ),
    Exam(
        slug = "aadhaar-update",
        name = "Aadhaar Enrolment / Update",
        shortName = "Aadhaar",
        authority = "UIDAI",
        category = "identity",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 10, 100, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "driving-licence",
        name = "Driving Licence (Parivahan Sarathi)",
        shortName = "Driving Licence",
        authority = "Ministry of Road Transport",
        category = "identity",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 5, 20, "#ffffff", null),
            DocSpec(DocType.SIGNATURE, 140, 60, 5, 20, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "voter-id",
        name = "Voter ID (Form 6 / NVSP)",
        shortName = "Voter ID",
        authority = "Election Commission of India",
        category = "identity",
        specs = listOf(
            DocSpec(DocType.PHOTO, 200, 230, 10, 200, "#ffffff", null),
        ),
    ),
    Exam(
        slug = "us-visa",
        name = "US Visa / Green Card Lottery (DV)",
        shortName = "US Visa",
        authority = "US Department of State",
        category = "visa",
        specs = listOf(
            DocSpec(DocType.PHOTO, 600, 600, 10, 240, "#ffffff", "2x2 inch square, white background, head height 50-69% of image."),
        ),
    ),
    Exam(
        slug = "uk-visa",
        name = "UK Visa",
        shortName = "UK Visa",
        authority = "UK Home Office",
        category = "visa",
        specs = listOf(
            DocSpec(DocType.PHOTO, 600, 750, 50, 6000, "#f5f5f5", "UKVI requires at least 600 x 750 px, 50 KB to 6 MB, portrait orientation, plain light background."),
        ),
    ),
    Exam(
        slug = "schengen-visa",
        name = "Schengen Visa",
        shortName = "Schengen Visa",
        authority = "EU Member States",
        category = "visa",
        specs = listOf(
            DocSpec(DocType.PHOTO, 413, 531, 10, 1000, "#ffffff", "35mm x 45mm, light background."),
        ),
    ),
    Exam(
        slug = "canada-visa",
        name = "Canada Visa / PR",
        shortName = "Canada Visa",
        authority = "IRCC",
        category = "visa",
        specs = listOf(
            DocSpec(DocType.PHOTO, 420, 540, 60, 4000, "#ffffff", "35mm x 45mm, chin to crown 31-36mm."),
        ),
    ),
)
