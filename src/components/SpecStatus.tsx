import { isSpecAudited, type Exam } from "@/data/presets";

/** Tells the visitor how trustworthy a preset is, and links to the official document when we have one. */
export function SpecStatus({ exam }: { exam: Exam }) {
  const audited = isSpecAudited(exam);

  return (
    <p
      className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
        audited
          ? "border-green-200 bg-green-50 text-green-900"
          : "border-amber-200 bg-amber-50 text-amber-900"
      }`}
    >
      {audited ? (
        <>
          Checked against the official {exam.authority} upload instructions on {exam.lastVerified}.
        </>
      ) : (
        <>
          Collected from earlier {exam.authority} notifications and not yet re-checked against the
          current one. Confirm the pixel and KB limits in your own notification before you upload.
        </>
      )}
      {exam.sourceUrl && (
        <>
          {" "}
          <a
            href={exam.sourceUrl}
            target="_blank"
            rel="noopener nofollow"
            className="font-medium underline"
          >
            Official source
          </a>
        </>
      )}
    </p>
  );
}
