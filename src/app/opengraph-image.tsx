import { ImageResponse } from "next/og";

export const alt = "Instant Photo Resize — exact px and KB for every exam form";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, opacity: 0.9 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#fff",
              color: "#1d4ed8",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            IPR
          </div>
          instantphotoresize.com
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 36,
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          <span>Exam photo &amp; signature</span>
          <span>in the exact px and KB size</span>
        </div>
        <div style={{ marginTop: 30, fontSize: 34, opacity: 0.92 }}>
          SSC · RRB · UPSC · IBPS · NEET · Passport — free, no upload, no watermark
        </div>
      </div>
    ),
    size,
  );
}
