import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: Digital, IT and Telecom services in ${site.address.locality}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview card shown when a page is shared on WhatsApp, LinkedIn or social media. */
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #e2edff 0%, #ffffff 55%, #e0f4ff 100%)",
          color: "#0b1730",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#1453d1", display: "flex" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05 }}>{site.tagline}</div>
          <div style={{ display: "flex", fontSize: 34, color: "#4f5f78" }}>
            {`Digital · IT · Telecom services in ${site.address.locality}, ${site.address.region}`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ display: "flex", padding: "14px 30px", borderRadius: 999, background: "#1453d1", color: "#ffffff", fontSize: 30, fontWeight: 700 }}>
            {`Call ${site.phone.display}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
