import { ImageResponse } from "next/og";
import { siteContent } from "@/content/content";

export const alt = siteContent.seo.title;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#09090b",
          color: "#f4f4f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#ff4d29",
          }}
        >
          <span>{siteContent.person.tagline}</span>
          <span style={{ color: "#a1a1aa" }}>{siteContent.person.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.96,
            }}
          >
            {siteContent.person.name}
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#a1a1aa",
              letterSpacing: "-0.02em",
            }}
          >
            {siteContent.person.roleLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(244, 244, 240, 0.14)",
            paddingTop: 28,
            fontSize: 20,
            color: "#787882",
          }}
        >
          <span>github.com/{siteContent.person.handle}</span>
          <span>{siteContent.person.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
