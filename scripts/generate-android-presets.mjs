// Generates the Android preset table from the single source of truth in src/data/presets.ts.
// Run with: node scripts/generate-android-presets.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "android/app/src/main/java/com/formfit/app/data/Presets.kt");

const json = execFileSync(
  "npx",
  [
    "--yes",
    "tsx",
    "--eval",
    `import { EXAMS } from "./src/data/presets"; process.stdout.write(JSON.stringify(EXAMS));`,
  ],
  { cwd: root, encoding: "utf8" },
);

const exams = JSON.parse(json);

const kt = (s) => JSON.stringify(s);
const specKt = (docType, spec) =>
  `DocSpec(DocType.${docType.toUpperCase()}, ${spec.widthPx}, ${spec.heightPx}, ${spec.minKb ?? 0}, ${spec.maxKb}, ${kt(spec.bgColor ?? "#ffffff")}, ${spec.notes ? kt(spec.notes) : "null"})`;

const body = exams
  .map(
    (e) => `    Exam(
        slug = ${kt(e.slug)},
        name = ${kt(e.name)},
        shortName = ${kt(e.shortName)},
        authority = ${kt(e.authority)},
        category = ${kt(e.category)},
        specs = listOf(
${Object.entries(e.specs)
  .map(([d, s]) => `            ${specKt(d, s)},`)
  .join("\n")}
        ),
    ),`,
  )
  .join("\n");

const file = `package com.formfit.app.data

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
        get() = "\${widthPx}×\${heightPx} px, " +
            (if (minKb > 0) "\$minKb–\$maxKb KB" else "max \$maxKb KB") + ", JPG"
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
${body}
)
`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, file);
console.log(`Wrote ${out} (${exams.length} exams)`);
