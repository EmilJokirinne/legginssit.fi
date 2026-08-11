import { ImageResponse } from "next/og";

export const alt = "Legginssit.fi – Selkeä suomalainen verkkopalvelu";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          backgroundColor: "#F4F5F6",
          color: "#14171A",
          padding: "96px",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#9E2A46",
          }}
        >
          Suomalainen verkkopalvelu
        </div>
        <div style={{ display: "flex", fontSize: 128, fontWeight: 700, marginTop: 28 }}>
          <span>Legginssit</span>
          <span style={{ color: "#9E2A46" }}>.fi</span>
        </div>
        <div style={{ fontSize: 44, color: "#5B6469", marginTop: 16 }}>
          Yksinkertainen ja selkeä verkkopalvelu suomalaisille.
        </div>
      </div>
    ),
    size,
  );
}
