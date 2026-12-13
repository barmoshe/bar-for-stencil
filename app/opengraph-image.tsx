import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Bar Moshe, for Stencil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Stencil's hero, as a share card: the pill, the black headline, the prompt box.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#0c0c0c",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 18px 8px 8px",
            borderRadius: 999,
            border: "1px solid rgba(0,0,0,0.1)",
            background: "#f6f5f1",
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", padding: "4px 12px", borderRadius: 999, background: "#fff", fontWeight: 700, fontSize: 18 }}>
            Applying
          </div>
          Platform Engineer, Agents · Tel Aviv
        </div>
        <div style={{ display: "flex", marginTop: 34, fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>
          Bar Moshe, for Stencil.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            width: 760,
            marginTop: 44,
            padding: "22px 22px 22px 28px",
            border: "1px solid rgba(0,0,0,0.14)",
            borderRadius: 18,
            fontSize: 24,
            color: "#7a7a7a",
          }}
        >
          <div style={{ display: "flex", width: 620 }}>A lesson book for guitar teachers, and agents that keep improving it.</div>
          <div style={{ display: "flex", width: 40, height: 40, borderRadius: 999, background: "#d0ff71" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
