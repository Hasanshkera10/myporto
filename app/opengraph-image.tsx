import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = "Hasan Shkera premium digital portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#121211",
          color: "#f6f3ee",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            background:
              "radial-gradient(circle at 24% 20%, rgba(185,147,98,0.34), transparent 30%), radial-gradient(circle at 76% 74%, rgba(78,91,74,0.5), transparent 32%)",
            inset: 0,
            position: "absolute",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
          <span style={{ fontSize: 28, letterSpacing: 5, textTransform: "uppercase" }}>
            {siteConfig.name}
          </span>
          <span style={{ color: "#b99362", fontSize: 24 }}>Portfolio</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 880,
            position: "relative",
          }}
        >
          <h1 style={{ fontSize: 92, letterSpacing: -4, lineHeight: 0.92, margin: 0 }}>
            Premium digital presence for ambitious brands.
          </h1>
          <p style={{ color: "rgba(246,243,238,0.72)", fontSize: 28, lineHeight: 1.35, marginTop: 32 }}>
            Brand systems, web experiences, product strategy, and growth assets.
          </p>
        </div>
      </div>
    ),
    size,
  );
}
