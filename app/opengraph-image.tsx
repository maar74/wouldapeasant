import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Would a Medieval Peasant Understand This?";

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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #f7f0e4 0%, #fff 45%, #f4ead7 100%)",
          color: "#191210",
          fontSize: 38,
          fontWeight: 600,
          lineHeight: 1.2,
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase" }}>
          WouldAPeasant.com
        </div>
        <div style={{ marginTop: 28, maxWidth: 900 }}>
          Would a Medieval Peasant Understand This?
        </div>
        <div style={{ marginTop: 24, fontSize: 28, fontWeight: 500, color: "#4b5563" }}>
          Type a modern thing. Get a silly medieval misunderstanding—locally, instantly.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
