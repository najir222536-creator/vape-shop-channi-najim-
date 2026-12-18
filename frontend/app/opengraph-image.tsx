import { ImageResponse } from "next/og";
import { SEO_CONFIG } from "@/config/seo";

export const alt = `${SEO_CONFIG.brandName} — 100% Authentic Vapes & 30-Min Express Delivery`;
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
          padding: "64px",
          background: "linear-gradient(135deg, #09090b 0%, #141418 65%, #1c1917 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#facc15",
              color: "#09090b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            VS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "0.04em" }}>
              {SEO_CONFIG.shortBrand}
            </span>
            <span style={{ fontSize: "16px", fontWeight: 700, color: "#facc15", letterSpacing: "0.14em" }}>
              {SEO_CONFIG.brandSubtext}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(250, 204, 21, 0.45)",
              background: "rgba(250, 204, 21, 0.12)",
              color: "#facc15",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            100% Genuine • Same-Day 30–60 Min Express Delivery
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              fontSize: "58px",
              fontWeight: 900,
              lineHeight: 1.12,
            }}
          >
            <span>Vape Shop Chennai —</span>
            <span style={{ color: "#facc15" }}>#1 Authentic Store</span>
          </div>
          <div style={{ fontSize: "24px", color: "#a1a1aa", lineHeight: 1.4 }}>
            Disposable Vapes, Pod Systems, Coils &amp; Nicotine Salts delivered discreetly across T. Nagar, Anna Nagar, Adyar &amp; OMR, Chennai.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#e4e4e7",
          }}
        >
          <span>QR Code Verified</span>
          <span>•</span>
          <span>30–60m CHN Express</span>
          <span>•</span>
          <span>100% Discreet Packaging</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
