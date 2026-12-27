import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ACQ IAS Academy — OCS examination coaching in Bhubaneswar";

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
          padding: 84,
          background: "#f5f5f3",
          color: "#171717",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 700, color: "#0a3a6e", letterSpacing: 5 }}>ACQ IAS ACADEMY</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.08, marginTop: 28 }}>OCS Examination
          <br />Coaching
        </div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#555555" }}>{site.city}, Odisha</div>
        <div style={{ fontSize: 22, marginTop: 18, color: "#555555" }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
