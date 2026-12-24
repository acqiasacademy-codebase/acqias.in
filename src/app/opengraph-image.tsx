import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "OPSC OCS / OAS coaching";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#101a33", color: "white" }}>
      <div style={{ fontSize: 72 }}>OPSC OCS / OAS Coaching</div>
      <div style={{ fontSize: 36, marginTop: 24 }}>{`${site.name}, ${site.city}`}</div>
    </div>, size);
}
